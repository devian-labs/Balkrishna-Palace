import { insertReservation } from "./ezee";
import { claimOnce, recordReservation, getReservation } from "./idempotency";
import { sendBookingEmails, sendReservationFailureAlert } from "./email";
import type { BookingPayload } from "./types";

export interface ProcessResult {
  ok: boolean;
  reservationId?: string;
  alreadyProcessed?: boolean;
  error?: string;
}

/**
 * Idempotently turn a verified payment into an eZee reservation + emails.
 * Safe to call from both the verify route and the webhook — only the first
 * caller per payment actually pushes to eZee.
 */
export async function processBooking(
  booking: BookingPayload,
  paymentRef: { orderId: string; paymentId: string },
): Promise<ProcessResult> {
  const key = paymentRef.paymentId;

  const won = await claimOnce(`pay:${key}`);
  if (!won) {
    const existing = await getReservation(key);
    return { ok: true, reservationId: existing ?? undefined, alreadyProcessed: true };
  }

  const result = await insertReservation(booking, paymentRef);

  if (!result.ok || !result.reservationId) {
    // Payment is captured but eZee push failed — alert the hotel to act.
    await sendReservationFailureAlert(booking, paymentRef.paymentId, result.error ?? "unknown");
    return { ok: false, error: result.error ?? "Reservation failed." };
  }

  await recordReservation(key, result.reservationId);
  await sendBookingEmails(booking, result.reservationId);
  return { ok: true, reservationId: result.reservationId };
}
