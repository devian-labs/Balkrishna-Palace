import crypto from "node:crypto";
import Razorpay from "razorpay";
import type { BookingPayload } from "./types";

const KEY_ID = process.env.RAZORPAY_KEY_ID ?? "";
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET ?? "";

function client(): Razorpay {
  if (!KEY_ID || !KEY_SECRET) {
    throw new Error(
      "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
    );
  }
  return new Razorpay({ key_id: KEY_ID, key_secret: KEY_SECRET });
}

/**
 * Razorpay order `notes` only accept string values, so we serialise the
 * server-trusted booking payload into JSON and read it back on verify.
 */
export async function createOrder(amountPaise: number, booking: BookingPayload) {
  const rzp = client();
  return rzp.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: `bp_${Date.now()}`,
    notes: { booking: JSON.stringify(booking) },
  });
}

export async function fetchOrder(orderId: string) {
  return client().orders.fetch(orderId);
}

export async function fetchPayment(paymentId: string) {
  return client().payments.fetch(paymentId);
}

/** Read the booking payload back out of an order's notes. */
export function bookingFromOrderNotes(notes: unknown): BookingPayload | null {
  const raw = (notes as { booking?: string })?.booking;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as BookingPayload;
  } catch {
    return null;
  }
}

/** Verify the checkout handler signature: HMAC_SHA256(order_id|payment_id). */
export function verifyPaymentSignature(args: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const expected = crypto
    .createHmac("sha256", KEY_SECRET)
    .update(`${args.orderId}|${args.paymentId}`)
    .digest("hex");
  return timingSafeEqual(expected, args.signature);
}

/** Verify a Razorpay webhook signature against the raw request body. */
export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "";
  if (!secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return timingSafeEqual(expected, signature);
}

function timingSafeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}
