import { NextResponse } from "next/server";
import {
  verifyWebhookSignature,
  bookingFromOrderNotes,
  fetchOrder,
} from "@/lib/razorpay";
import { processBooking } from "@/lib/process-booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Safety net: if the guest closes the tab before /verify finishes, Razorpay's
 * `payment.captured` webhook still completes the eZee reservation. Idempotency
 * in processBooking() prevents a double push when both paths run.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyWebhookSignature(raw, signature)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: { payment?: { entity?: { id?: string; order_id?: string; notes?: unknown } } };
  };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  if (event.event !== "payment.captured") {
    return NextResponse.json({ ok: true, ignored: event.event });
  }

  const entity = event.payload?.payment?.entity;
  const paymentId = entity?.id;
  const orderId = entity?.order_id;
  if (!paymentId || !orderId) {
    return NextResponse.json({ ok: true, ignored: "missing-ids" });
  }

  // Prefer notes on the payment; fall back to fetching the order.
  let booking = bookingFromOrderNotes(entity?.notes);
  if (!booking) {
    try {
      const order = await fetchOrder(orderId);
      booking = bookingFromOrderNotes(order.notes);
    } catch (err) {
      console.error("[webhook] fetch order", err);
    }
  }
  if (!booking) {
    return NextResponse.json({ ok: true, ignored: "no-booking-notes" });
  }

  const result = await processBooking(booking, { orderId, paymentId });
  // Always 200 so Razorpay doesn't retry indefinitely; failures are alerted via email.
  return NextResponse.json({ ok: result.ok, reservationId: result.reservationId });
}
