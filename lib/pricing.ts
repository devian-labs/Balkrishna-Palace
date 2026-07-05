import type { AvailabilityRequest } from "./types";

export const MAX_NIGHTS = 30;
export const MAX_GUESTS = 6;

/** Whole nights between two YYYY-MM-DD dates. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = Date.parse(`${checkIn}T00:00:00Z`);
  const b = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

function todayUTC(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Validate an availability/booking request. Returns an error string, or null
 * if valid. Used by every server route — never trust the client.
 */
export function validateStay(req: AvailabilityRequest): string | null {
  const { checkIn, checkOut, adults, children } = req;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) {
    return "Invalid dates.";
  }
  if (checkIn < todayUTC()) return "Check-in date cannot be in the past.";

  const nights = nightsBetween(checkIn, checkOut);
  if (nights <= 0) return "Check-out must be after check-in.";
  if (nights > MAX_NIGHTS) return `Maximum stay is ${MAX_NIGHTS} nights.`;

  if (!Number.isInteger(adults) || adults < 1) return "At least one adult is required.";
  if (!Number.isInteger(children) || children < 0) return "Invalid number of children.";
  if (adults + children > MAX_GUESTS) return `Maximum ${MAX_GUESTS} guests per room.`;

  return null;
}

/** Convert rupees to integer paise for Razorpay. */
export function toPaise(rupees: number): number {
  return Math.round(rupees * 100);
}
