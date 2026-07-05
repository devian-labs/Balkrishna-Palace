import { NextResponse } from "next/server";
import { priceRoom } from "@/lib/ezee";
import { createOrder } from "@/lib/razorpay";
import { validateStay, nightsBetween, toPaise } from "@/lib/pricing";
import type { AvailabilityRequest, BookingPayload, GuestDetails } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanGuest(g: Partial<GuestDetails>): GuestDetails | null {
  const firstName = String(g.firstName ?? "").trim();
  const lastName = String(g.lastName ?? "").trim();
  const email = String(g.email ?? "").trim();
  const phone = String(g.phone ?? "").trim();
  if (!firstName || !lastName) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (!/^[+\d][\d\s-]{7,15}$/.test(phone)) return null;
  return {
    firstName,
    lastName,
    email,
    phone,
    address: String(g.address ?? "").trim() || undefined,
    notes: String(g.notes ?? "").trim() || undefined,
  };
}

export async function POST(request: Request) {
  let body: {
    roomId?: string;
    stay?: AvailabilityRequest;
    guest?: Partial<GuestDetails>;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const roomId = String(body.roomId ?? "");
  const stay: AvailabilityRequest = {
    checkIn: String(body.stay?.checkIn ?? ""),
    checkOut: String(body.stay?.checkOut ?? ""),
    adults: Number(body.stay?.adults ?? 0),
    children: Number(body.stay?.children ?? 0),
  };

  const stayError = validateStay(stay);
  if (stayError) return NextResponse.json({ error: stayError }, { status: 400 });

  const guest = cleanGuest(body.guest ?? {});
  if (!guest) {
    return NextResponse.json(
      { error: "Please provide a valid name, email and phone number." },
      { status: 400 },
    );
  }

  // Re-price authoritatively from eZee — never trust a client-sent amount.
  let priced;
  try {
    priced = await priceRoom(roomId, stay);
  } catch (err) {
    console.error("[order] pricing", err);
    return NextResponse.json(
      { error: "Could not confirm availability. Please try again." },
      { status: 502 },
    );
  }
  if (!priced) {
    return NextResponse.json(
      { error: "Sorry, that room is no longer available for the selected dates." },
      { status: 409 },
    );
  }

  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const booking: BookingPayload = {
    roomId,
    roomName: priced.name,
    checkIn: stay.checkIn,
    checkOut: stay.checkOut,
    nights,
    adults: stay.adults,
    children: stay.children,
    ratePerNight: priced.ratePerNight,
    totalAmount: priced.totalAmount,
    guest,
  };

  try {
    const order = await createOrder(toPaise(priced.totalAmount), booking);
    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      booking: {
        roomName: booking.roomName,
        nights,
        ratePerNight: booking.ratePerNight,
        totalAmount: booking.totalAmount,
      },
    });
  } catch (err) {
    console.error("[order] razorpay", err);
    return NextResponse.json(
      { error: "Could not start payment. Please try again." },
      { status: 502 },
    );
  }
}
