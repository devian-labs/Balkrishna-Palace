/** Shared domain types for the booking flow. */

export interface Room {
  /** Stable slug used in UI and as the eZee room-type key mapping. */
  id: string;
  name: string;
  subtitle: string;
  /** eZee room type code — wired from eZee config. Falls back to `id` in mock. */
  ezeeRoomTypeCode?: string;
  /** Display rate (₹/night) used before live availability is fetched. */
  baseRate: number;
  maxGuests: number;
  size: string;
  bed: string;
  view: string;
  image: string;
  /** Additional photos shown in the room's gallery on its detail page. */
  images?: string[];
  features: { icon: string; label: string }[];
  featured?: boolean;
}

/** A bookable, priced room option returned from the availability check. */
export interface RoomAvailability {
  roomId: string;
  name: string;
  ratePerNight: number; // ₹
  totalAmount: number; // ₹ for the whole stay (nights * rate)
  available: boolean;
  maxGuests: number;
}

export interface AvailabilityRequest {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  adults: number;
  children: number;
}

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  notes?: string;
}

/** Full booking payload — stored in Razorpay order notes (server-trusted). */
export interface BookingPayload {
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  ratePerNight: number;
  totalAmount: number; // ₹
  guest: GuestDetails;
}

export interface ReservationResult {
  ok: boolean;
  reservationId?: string;
  error?: string;
}
