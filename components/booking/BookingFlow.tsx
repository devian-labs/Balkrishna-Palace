"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Users,
  Check,
  Loader2,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { rooms as roomCatalog } from "@/lib/data";
import type { RoomAvailability, GuestDetails } from "@/lib/types";

const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

function todayStr(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

type Step = "stay" | "room" | "guest" | "paying";

export function BookingFlow({ initialRoom }: { initialRoom?: string }) {
  const router = useRouter();

  const [step, setStep] = useState<Step>("stay");
  const [checkIn, setCheckIn] = useState(todayStr());
  const [checkOut, setCheckOut] = useState(todayStr(1));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [results, setResults] = useState<RoomAvailability[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(
    initialRoom && roomCatalog.some((r) => r.id === initialRoom) ? initialRoom : null,
  );

  const [guest, setGuest] = useState<GuestDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nights = useMemo(() => {
    const a = Date.parse(`${checkIn}T00:00:00Z`);
    const b = Date.parse(`${checkOut}T00:00:00Z`);
    if (Number.isNaN(a) || Number.isNaN(b)) return 0;
    return Math.max(0, Math.round((b - a) / 86_400_000));
  }, [checkIn, checkOut]);

  const chosen = results.find((r) => r.roomId === selectedRoom) ?? null;

  // ── Step 1: availability ────────────────────────────────────────────
  async function checkAvailability() {
    setError(null);
    if (nights <= 0) {
      setError("Check-out must be after check-in.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkIn, checkOut, adults, children }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not load availability.");
      setResults(data.rooms);
      setStep("room");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // ── Step 3 → payment ────────────────────────────────────────────────
  async function startPayment() {
    if (!chosen) return;
    setError(null);

    if (!window.Razorpay) {
      setError("Payment library is still loading. Please try again in a moment.");
      return;
    }

    setLoading(true);
    setStep("paying");
    try {
      const res = await fetch("/api/booking/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: chosen.roomId,
          stay: { checkIn, checkOut, adults, children },
          guest,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not start payment.");

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "The Balkrishna Palace",
        description: `${chosen.name} · ${nights} night(s)`,
        image: "/assets/logo.webp",
        order_id: data.orderId,
        prefill: {
          name: `${guest.firstName} ${guest.lastName}`,
          email: guest.email,
          contact: guest.phone,
        },
        theme: { color: "#AD7535" },
        handler: (response) => verifyPayment(response),
        modal: {
          ondismiss: () => {
            setLoading(false);
            setStep("guest");
            setError("Payment was cancelled. You have not been charged.");
          },
        },
      });
      rzp.open();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start payment.");
      setStep("guest");
      setLoading(false);
    }
  }

  async function verifyPayment(response: RazorpayHandlerResponse) {
    try {
      const res = await fetch("/api/booking/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(response),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Verification failed.");

      sessionStorage.setItem(
        "bp_booking",
        JSON.stringify({ reservationId: data.reservationId, ...data.booking }),
      );
      router.push("/booking/success");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Payment received but confirmation failed — our team will contact you.",
      );
      setStep("guest");
      setLoading(false);
    }
  }

  const guestValid =
    guest.firstName.trim() &&
    guest.lastName.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email) &&
    /^[+\d][\d\s-]{7,15}$/.test(guest.phone);

  return (
    <div className="max-w-3xl mx-auto">
      <Stepper step={step} />

      {error && (
        <div className="mb-6 border border-red-500/40 bg-red-500/10 text-red-200 text-sm px-4 py-3">
          {error}
        </div>
      )}

      {/* STEP 1 — STAY */}
      {step === "stay" && (
        <div className="bg-[#111] border border-gold/15 p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-cream mb-6">Your Stay</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Check-in" icon={<CalendarDays className="w-4 h-4" />}>
              <input
                type="date"
                value={checkIn}
                min={todayStr()}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (e.target.value >= checkOut) {
                    const d = new Date(e.target.value);
                    d.setDate(d.getDate() + 1);
                    setCheckOut(d.toISOString().slice(0, 10));
                  }
                }}
                className="bp-input"
              />
            </Field>
            <Field label="Check-out" icon={<CalendarDays className="w-4 h-4" />}>
              <input
                type="date"
                value={checkOut}
                min={todayStr(1)}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bp-input"
              />
            </Field>
            <Field label="Adults" icon={<Users className="w-4 h-4" />}>
              <select value={adults} onChange={(e) => setAdults(Number(e.target.value))} className="bp-input">
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </Field>
            <Field label="Children" icon={<Users className="w-4 h-4" />}>
              <select value={children} onChange={(e) => setChildren(Number(e.target.value))} className="bp-input">
                {[0, 1, 2].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </Field>
          </div>
          <p className="text-cream/40 text-xs mt-4">
            {nights > 0 ? `${nights} night(s)` : "Select valid dates"}
          </p>
          <button onClick={checkAvailability} disabled={loading} className="bp-btn-primary mt-6 w-full">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Check Availability
          </button>
        </div>
      )}

      {/* STEP 2 — ROOMS */}
      {step === "room" && (
        <div>
          <BackBtn onClick={() => setStep("stay")} />
          <h2 className="font-serif text-2xl text-cream mb-1">Choose Your Room</h2>
          <p className="text-cream/40 text-sm mb-6">
            {checkIn} → {checkOut} · {nights} night(s) · {adults + children} guest(s)
          </p>
          <div className="space-y-3">
            {results.map((r) => {
              const cat = roomCatalog.find((c) => c.id === r.roomId);
              const active = selectedRoom === r.roomId;
              return (
                <button
                  key={r.roomId}
                  disabled={!r.available}
                  onClick={() => setSelectedRoom(r.roomId)}
                  className={`w-full text-left p-5 border transition-all ${
                    !r.available
                      ? "border-cream/5 opacity-40 cursor-not-allowed"
                      : active
                        ? "border-gold bg-gold/5"
                        : "border-gold/15 bg-[#111] hover:border-gold/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-serif text-lg text-cream">{r.name}</p>
                      <p className="text-cream/40 text-xs mt-0.5">{cat?.subtitle}</p>
                      {!r.available && (
                        <p className="text-red-300/70 text-xs mt-1">Not available for these dates</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-gold text-xl font-bold">{inr(r.ratePerNight)}</p>
                      <p className="text-cream/35 text-[10px]">per night</p>
                      {r.available && (
                        <p className="text-cream/55 text-xs mt-1">{inr(r.totalAmount)} total</p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setStep("guest")}
            disabled={!chosen}
            className="bp-btn-primary mt-6 w-full disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      )}

      {/* STEP 3 — GUEST + REVIEW */}
      {(step === "guest" || step === "paying") && chosen && (
        <div>
          <BackBtn onClick={() => setStep("room")} disabled={step === "paying"} />
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-[#111] border border-gold/15 p-6">
              <h2 className="font-serif text-2xl text-cream mb-6">Guest Details</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input placeholder="First name *" value={guest.firstName} onChange={(e) => setGuest({ ...guest, firstName: e.target.value })} className="bp-input" />
                <input placeholder="Last name *" value={guest.lastName} onChange={(e) => setGuest({ ...guest, lastName: e.target.value })} className="bp-input" />
                <input placeholder="Email *" type="email" value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} className="bp-input" />
                <input placeholder="Phone *" type="tel" value={guest.phone} onChange={(e) => setGuest({ ...guest, phone: e.target.value })} className="bp-input" />
                <input placeholder="Address (optional)" value={guest.address} onChange={(e) => setGuest({ ...guest, address: e.target.value })} className="bp-input sm:col-span-2" />
                <textarea placeholder="Special requests (optional)" value={guest.notes} onChange={(e) => setGuest({ ...guest, notes: e.target.value })} rows={3} className="bp-input sm:col-span-2 resize-none" />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-[#111] border border-gold/25 p-6 sticky top-24">
                <h3 className="font-serif text-lg text-cream mb-4">Summary</h3>
                <dl className="space-y-2 text-sm">
                  <Row k="Room" v={chosen.name} />
                  <Row k="Check-in" v={checkIn} />
                  <Row k="Check-out" v={checkOut} />
                  <Row k="Nights" v={String(nights)} />
                  <Row k="Guests" v={`${adults}A ${children}C`} />
                  <Row k="Rate / night" v={inr(chosen.ratePerNight)} />
                </dl>
                <div className="border-t border-gold/15 mt-4 pt-4 flex items-center justify-between">
                  <span className="text-cream font-medium">Total</span>
                  <span className="font-serif text-gold text-2xl font-bold">{inr(chosen.totalAmount)}</span>
                </div>
                <button
                  onClick={startPayment}
                  disabled={!guestValid || loading}
                  className="bp-btn-primary mt-5 w-full disabled:opacity-40"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  {loading ? "Processing…" : `Pay ${inr(chosen.totalAmount)}`}
                </button>
                <p className="text-cream/35 text-[11px] text-center mt-3 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Secured by Razorpay
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "stay", label: "Stay" },
    { id: "room", label: "Room" },
    { id: "guest", label: "Details" },
  ];
  const order: Step[] = ["stay", "room", "guest", "paying"];
  const current = order.indexOf(step);
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {steps.map((s, i) => {
        const done = order.indexOf(s.id) < current;
        const active = s.id === step || (step === "paying" && s.id === "guest");
        return (
          <div key={s.id} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 ${active ? "text-gold" : done ? "text-cream/60" : "text-cream/30"}`}>
              <span className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs ${active ? "border-gold bg-gold/10" : done ? "border-cream/40" : "border-cream/20"}`}>
                {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </span>
              <span className="text-[11px] tracking-[0.15em] uppercase hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && <span className="w-6 h-px bg-cream/15" />}
          </div>
        );
      })}
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 text-cream/50 text-[11px] tracking-[0.15em] uppercase mb-2">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-cream/45">{k}</dt>
      <dd className="text-cream/80">{v}</dd>
    </div>
  );
}

function BackBtn({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} className="flex items-center gap-2 text-cream/50 hover:text-gold text-xs mb-5 disabled:opacity-30 transition-colors">
      <ArrowLeft className="w-4 h-4" /> Back
    </button>
  );
}
