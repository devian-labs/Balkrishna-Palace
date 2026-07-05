/**
 * eZee Reservation / Booking-Engine adapter.
 *
 * This module is the ONLY place that knows eZee's API shape. The exact endpoint
 * names, parameters and response fields come from the eZee connectivity portal
 * (api.ezeetechnosys.com) / eZee sales docs — when the real contract is in hand,
 * adjust `fetchEzeeAvailability` and `pushEzeeReservation` below; nothing else
 * in the app needs to change.
 *
 * Set EZEE_MOCK=true to run the full booking flow against local data without
 * touching eZee (useful for development and Razorpay test-mode).
 */

import { rooms, getRoom } from "./data";
import { nightsBetween } from "./pricing";
import type {
  AvailabilityRequest,
  BookingPayload,
  RoomAvailability,
  ReservationResult,
} from "./types";

const MOCK = process.env.EZEE_MOCK === "true";
const API_BASE = process.env.EZEE_API_BASE ?? "";
const HOTEL_CODE = process.env.EZEE_HOTEL_CODE ?? "";
const AUTH_CODE = process.env.EZEE_AUTH_CODE ?? "";

function ensureConfigured() {
  if (MOCK) return;
  if (!API_BASE || !HOTEL_CODE || !AUTH_CODE) {
    throw new Error(
      "eZee API is not configured. Set EZEE_API_BASE, EZEE_HOTEL_CODE and EZEE_AUTH_CODE, or EZEE_MOCK=true.",
    );
  }
}

// ── Availability ────────────────────────────────────────────────────────────

export async function checkAvailability(
  req: AvailabilityRequest,
): Promise<RoomAvailability[]> {
  ensureConfigured();
  const nights = nightsBetween(req.checkIn, req.checkOut);
  const occupancy = req.adults + req.children;

  if (MOCK) {
    return rooms.map((r) => ({
      roomId: r.id,
      name: r.name,
      ratePerNight: r.baseRate,
      totalAmount: r.baseRate * nights,
      available: r.maxGuests >= occupancy,
      maxGuests: r.maxGuests,
    }));
  }

  return fetchEzeeAvailability(req, nights, occupancy);
}

/** Live availability + rates from eZee. Adjust to the real response shape. */
async function fetchEzeeAvailability(
  req: AvailabilityRequest,
  nights: number,
  occupancy: number,
): Promise<RoomAvailability[]> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_type: "GetRoomAvailabilityRate",
      HotelCode: HOTEL_CODE,
      AuthCode: AUTH_CODE,
      check_in_date: req.checkIn,
      check_out_date: req.checkOut,
      adult: req.adults,
      child: req.children,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`eZee availability failed: ${res.status}`);
  }
  const data = (await res.json()) as unknown;

  // TODO: map the real eZee payload to RoomAvailability[]. We defensively map by
  // matching eZee room-type codes to our `rooms` config and fall back gracefully.
  const list = Array.isArray((data as { RoomInfo?: unknown[] }).RoomInfo)
    ? ((data as { RoomInfo: Record<string, unknown>[] }).RoomInfo)
    : [];

  return rooms.map((r) => {
    const match = list.find(
      (e) => String(e.RoomTypeCode ?? e.room_type_code) === (r.ezeeRoomTypeCode ?? r.id),
    );
    const rate = match ? Number(match.RoomRate ?? match.rate ?? r.baseRate) : r.baseRate;
    const avail = match ? Number(match.Availability ?? match.available ?? 0) > 0 : false;
    return {
      roomId: r.id,
      name: r.name,
      ratePerNight: rate,
      totalAmount: rate * nights,
      available: avail && r.maxGuests >= occupancy,
      maxGuests: r.maxGuests,
    };
  });
}

/** Server-authoritative re-pricing for a single room (used before payment). */
export async function priceRoom(
  roomId: string,
  req: AvailabilityRequest,
): Promise<RoomAvailability | null> {
  const all = await checkAvailability(req);
  return all.find((r) => r.roomId === roomId && r.available) ?? null;
}

// ── Reservation push ─────────────────────────────────────────────────────────

export async function insertReservation(
  booking: BookingPayload,
  paymentRef: { orderId: string; paymentId: string },
): Promise<ReservationResult> {
  ensureConfigured();

  if (MOCK) {
    return {
      ok: true,
      reservationId: `MOCK-${paymentRef.paymentId.slice(-8).toUpperCase()}`,
    };
  }

  return pushEzeeReservation(booking, paymentRef);
}

/** Push a prepaid reservation into eZee. Adjust to the real request shape. */
async function pushEzeeReservation(
  booking: BookingPayload,
  paymentRef: { orderId: string; paymentId: string },
): Promise<ReservationResult> {
  const room = getRoom(booking.roomId);
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_type: "InsertBooking",
      HotelCode: HOTEL_CODE,
      AuthCode: AUTH_CODE,
      // Idempotency hint so re-sends (verify + webhook) don't duplicate.
      external_booking_id: paymentRef.orderId,
      RoomTypeCode: room?.ezeeRoomTypeCode ?? booking.roomId,
      check_in_date: booking.checkIn,
      check_out_date: booking.checkOut,
      adult: booking.adults,
      child: booking.children,
      total_amount: booking.totalAmount,
      payment_status: "Paid",
      payment_gateway: "Razorpay",
      payment_reference: paymentRef.paymentId,
      guest: {
        first_name: booking.guest.firstName,
        last_name: booking.guest.lastName,
        email: booking.guest.email,
        phone: booking.guest.phone,
        address: booking.guest.address ?? "",
        special_request: booking.guest.notes ?? "",
      },
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    return { ok: false, error: `eZee reservation failed: ${res.status}` };
  }
  const data = (await res.json()) as Record<string, unknown>;
  const id =
    (data.reservation_no as string) ??
    (data.BookingId as string) ??
    (data.booking_id as string);

  if (!id) {
    return { ok: false, error: "eZee did not return a reservation id." };
  }
  return { ok: true, reservationId: String(id) };
}
