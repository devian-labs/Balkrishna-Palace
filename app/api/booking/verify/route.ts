import { NextResponse } from "next/server";
import {
  verifyPaymentSignature,
  fetchOrder,
  bookingFromOrderNotes,
} from "@/lib/razorpay";
import { processBooking } from "@/lib/process-booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const orderId = String(body.razorpay_order_id ?? "");
  const paymentId = String(body.razorpay_payment_id ?? "");
  const signature = String(body.razorpay_signature ?? "");

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment fields." }, { status: 400 });
  }

  // 1. Verify the payment actually came from Razorpay.
  if (!verifyPaymentSignature({ orderId, paymentId, signature })) {
    return NextResponse.json({ error: "Payment verification failed." }, { status: 400 });
  }

  // 2. Re-read the server-trusted booking from the order notes.
  let booking;
  try {
    const order = await fetchOrder(orderId);
    booking = bookingFromOrderNotes(order.notes);
  } catch (err) {
    console.error("[verify] fetch order", err);
    return NextResponse.json({ error: "Could not load order." }, { status: 502 });
  }
  if (!booking) {
    return NextResponse.json({ error: "Booking details not found." }, { status: 400 });
  }

  // 3. Idempotently push to eZee + send emails.
  const result = await processBooking(booking, { orderId, paymentId });
  if (!result.ok) {
    // Payment is safe; our team has been alerted to complete it manually.
    return NextResponse.json(
      {
        error:
          "Payment received, but we hit a snag confirming your room. Our team will contact you shortly.",
        paymentId,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    reservationId: result.reservationId,
    booking: {
      roomName: booking.roomName,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      nights: booking.nights,
      totalAmount: booking.totalAmount,
      guestName: `${booking.guest.firstName} ${booking.guest.lastName}`,
      email: booking.guest.email,
    },
  });
}
