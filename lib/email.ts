import { Resend } from "resend";
import { site } from "./site";
import type { BookingPayload } from "./types";

const API_KEY = process.env.RESEND_API_KEY;
const FROM = process.env.EMAIL_FROM ?? `The Balkrishna Palace <onboarding@resend.dev>`;
const HOTEL_EMAIL = process.env.HOTEL_NOTIFY_EMAIL ?? site.email;

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

function bookingRows(b: BookingPayload, reservationId: string): string {
  return `
    <tr><td style="padding:6px 0;color:#777">Reservation ID</td><td style="padding:6px 0;text-align:right;font-weight:600">${reservationId}</td></tr>
    <tr><td style="padding:6px 0;color:#777">Room</td><td style="padding:6px 0;text-align:right">${b.roomName}</td></tr>
    <tr><td style="padding:6px 0;color:#777">Check-in</td><td style="padding:6px 0;text-align:right">${b.checkIn}</td></tr>
    <tr><td style="padding:6px 0;color:#777">Check-out</td><td style="padding:6px 0;text-align:right">${b.checkOut}</td></tr>
    <tr><td style="padding:6px 0;color:#777">Nights</td><td style="padding:6px 0;text-align:right">${b.nights}</td></tr>
    <tr><td style="padding:6px 0;color:#777">Guests</td><td style="padding:6px 0;text-align:right">${b.adults} adult(s), ${b.children} child(ren)</td></tr>
    <tr><td style="padding:6px 0;color:#777;border-top:1px solid #eee">Total Paid</td><td style="padding:6px 0;text-align:right;font-weight:700;border-top:1px solid #eee">${inr(b.totalAmount)}</td></tr>
  `;
}

function shell(title: string, inner: string): string {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;background:#fff;color:#1a1a1a">
    <div style="background:#080808;padding:28px;text-align:center">
      <div style="color:#AD7535;font-size:20px;letter-spacing:3px;text-transform:uppercase">The Balkrishna Palace</div>
      <div style="color:#888;font-size:11px;letter-spacing:2px;margin-top:4px">JEYPORE · ODISHA</div>
    </div>
    <div style="padding:28px">
      <h2 style="margin:0 0 16px;font-size:18px">${title}</h2>
      ${inner}
    </div>
    <div style="padding:18px 28px;background:#f7f5f0;color:#999;font-size:12px;text-align:center">
      ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}<br/>
      ${site.phoneDisplay} · ${site.email}
    </div>
  </div>`;
}

/** Sends guest confirmation + hotel notification. Never throws (best-effort). */
export async function sendBookingEmails(
  b: BookingPayload,
  reservationId: string,
): Promise<void> {
  if (!API_KEY) {
    console.warn("[email] RESEND_API_KEY not set — skipping booking emails.");
    return;
  }
  const resend = new Resend(API_KEY);
  const table = `<table style="width:100%;border-collapse:collapse;font-size:14px">${bookingRows(b, reservationId)}</table>`;

  const guestHtml = shell(
    `Your stay is confirmed, ${b.guest.firstName}!`,
    `<p style="font-size:14px;color:#444;line-height:1.6">Thank you for booking directly with us. We look forward to welcoming you. Here are your booking details:</p>${table}
     <p style="font-size:13px;color:#777;margin-top:20px">Check-in from ${site.checkinTime} · Check-out by ${site.checkoutTime}. For any changes, call ${site.phoneDisplay}.</p>`,
  );

  const hotelHtml = shell(
    `New direct booking — ${b.roomName}`,
    `<p style="font-size:14px;color:#444">A new prepaid booking has been received and pushed to eZee.</p>${table}
     <table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:16px">
       <tr><td style="padding:6px 0;color:#777">Guest</td><td style="padding:6px 0;text-align:right">${b.guest.firstName} ${b.guest.lastName}</td></tr>
       <tr><td style="padding:6px 0;color:#777">Email</td><td style="padding:6px 0;text-align:right">${b.guest.email}</td></tr>
       <tr><td style="padding:6px 0;color:#777">Phone</td><td style="padding:6px 0;text-align:right">${b.guest.phone}</td></tr>
       ${b.guest.notes ? `<tr><td style="padding:6px 0;color:#777">Notes</td><td style="padding:6px 0;text-align:right">${b.guest.notes}</td></tr>` : ""}
     </table>`,
  );

  try {
    await Promise.all([
      resend.emails.send({ from: FROM, to: b.guest.email, subject: `Booking confirmed — The Balkrishna Palace (${reservationId})`, html: guestHtml }),
      resend.emails.send({ from: FROM, to: HOTEL_EMAIL, subject: `New booking: ${b.roomName} — ${reservationId}`, html: hotelHtml }),
    ]);
  } catch (err) {
    console.error("[email] Failed to send booking emails:", err);
  }
}

/** Alerts the hotel when payment succeeded but the eZee push failed. */
export async function sendReservationFailureAlert(
  b: BookingPayload,
  paymentId: string,
  error: string,
): Promise<void> {
  if (!API_KEY) {
    console.error("[email] RESERVATION FAILURE (no email configured):", { paymentId, error, b });
    return;
  }
  const resend = new Resend(API_KEY);
  const html = shell(
    "⚠️ ACTION REQUIRED — Paid booking not in eZee",
    `<p style="font-size:14px;color:#b00">Payment <b>${paymentId}</b> was captured but the reservation could NOT be created in eZee. Enter it manually or refund the guest.</p>
     <p style="font-size:13px;color:#777">Error: ${error}</p>
     <table style="width:100%;border-collapse:collapse;font-size:14px">${bookingRows(b, "—")}</table>
     <table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:12px">
       <tr><td style="padding:6px 0;color:#777">Guest</td><td style="padding:6px 0;text-align:right">${b.guest.firstName} ${b.guest.lastName} · ${b.guest.phone} · ${b.guest.email}</td></tr>
     </table>`,
  );
  try {
    await resend.emails.send({ from: FROM, to: HOTEL_EMAIL, subject: `⚠️ Paid booking NOT in eZee — ${paymentId}`, html });
  } catch (err) {
    console.error("[email] Failed to send failure alert:", err);
  }
}
