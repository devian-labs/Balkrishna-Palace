import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Booking Policy",
  description: `Terms of service, booking, cancellation and refund policy for ${site.name}.`,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-8">
          Terms &amp; Booking Policy
        </h1>
        <div className="space-y-6 font-garamond text-lg text-cream/60 leading-relaxed">
          <Section title="Bookings & Payment">
            All direct online bookings require full prepayment, processed securely
            through Razorpay. Your reservation is confirmed only after payment
            succeeds and you receive a confirmation email with a reservation ID.
          </Section>
          <Section title="Check-in / Check-out">
            Check-in from {site.checkinTime}; check-out by {site.checkoutTime}. A
            valid government photo ID is required at check-in for all guests.
          </Section>
          <Section title="Cancellation & Refunds">
            Cancellation and refund terms vary by rate and date. To cancel or
            modify a booking, contact us at {site.phoneDisplay} or {site.email}.
            Eligible refunds are returned to the original payment method via
            Razorpay within 5–7 business days.
          </Section>
          <Section title="Rates & Taxes">
            Rates are quoted in Indian Rupees (₹) and are inclusive of applicable
            taxes unless stated otherwise. Rates and availability are subject to
            change until a booking is confirmed.
          </Section>
          <Section title="Liability">
            The hotel is not responsible for loss of valuables not deposited at the
            front desk. Guests are liable for any damage caused during their stay.
          </Section>
          <Section title="Contact">
            {site.name}, {site.address.street}, {site.address.locality},{" "}
            {site.address.region} {site.address.postalCode}. {site.phoneDisplay} ·{" "}
            {site.email}.
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-xl text-cream mb-2">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
