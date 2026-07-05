"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Home } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

interface Confirmed {
  reservationId?: string;
  roomName?: string;
  checkIn?: string;
  checkOut?: string;
  nights?: number;
  totalAmount?: number;
  guestName?: string;
  email?: string;
}

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function SuccessPage() {
  const [data, setData] = useState<Confirmed | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bp_booking");
      if (raw) setData(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  return (
    <>
      <PageHeader />
      <main className="min-h-screen flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full text-center">
          <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold text-cream mb-3">
            Booking Confirmed
          </h1>

          {ready && data ? (
            <>
              <p className="font-garamond text-lg text-cream/55 mb-8">
                Thank you{data.guestName ? `, ${data.guestName}` : ""}! A confirmation
                {data.email ? ` has been sent to ${data.email}` : " has been sent to your email"}.
              </p>
              <div className="bg-[#111] border border-gold/20 p-6 text-left text-sm space-y-2.5 mb-8">
                {data.reservationId && (
                  <div className="flex justify-between border-b border-gold/10 pb-2.5 mb-1">
                    <span className="text-cream/45">Reservation ID</span>
                    <span className="text-gold font-semibold">{data.reservationId}</span>
                  </div>
                )}
                {data.roomName && <Row k="Room" v={data.roomName} />}
                {data.checkIn && <Row k="Check-in" v={data.checkIn} />}
                {data.checkOut && <Row k="Check-out" v={data.checkOut} />}
                {data.nights != null && <Row k="Nights" v={String(data.nights)} />}
                {data.totalAmount != null && (
                  <div className="flex justify-between border-t border-gold/10 pt-2.5 mt-1">
                    <span className="text-cream font-medium">Total Paid</span>
                    <span className="font-serif text-gold text-lg font-bold">{inr(data.totalAmount)}</span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <p className="font-garamond text-lg text-cream/55 mb-8">
              Your payment was successful and your booking is confirmed. A confirmation
              email is on its way. For any queries, call us at +91 80932 61999.
            </p>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-dark font-semibold text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-colors"
          >
            <Home className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-cream/45">{k}</span>
      <span className="text-cream/85">{v}</span>
    </div>
  );
}
