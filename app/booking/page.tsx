import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Book your room at The Balkrishna Palace, Jeypore directly online with instant confirmation and secure payment. Best rates guaranteed.",
  alternates: { canonical: "/booking" },
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;

  return (
    <>
      <PageHeader />
      <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Direct Booking
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-cream">
            Reserve Your Stay
          </h1>
          <p className="font-garamond text-lg text-cream/50 mt-3">
            Best rates guaranteed · Instant confirmation · Secure payment
          </p>
        </div>
        <Suspense fallback={null}>
          <BookingFlow initialRoom={room} />
        </Suspense>
      </main>
    </>
  );
}
