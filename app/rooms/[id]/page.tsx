import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, Maximize, BedDouble, Eye, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { RoomGallery } from "@/components/RoomGallery";
import { rooms, getRoom } from "@/lib/data";
import { telLink } from "@/lib/site";

export function generateStaticParams() {
  return rooms.map((r) => ({ id: r.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) return {};
  return {
    title: `${room.name} — Rooms & Suites`,
    description: `${room.name}: ${room.subtitle}. ${room.size}, ${room.bed}, ${room.view}. Starting at ₹${room.baseRate.toLocaleString("en-IN")}/night at The Balkrishna Palace, Jeypore.`,
    alternates: { canonical: `/rooms/${room.id}` },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) notFound();

  const images = room.images?.length ? room.images : [room.image];

  return (
    <>
      <PageHeader />
      <main className="min-h-screen bg-[#0D0D0D] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="ornament mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Rooms &amp; Suites
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-2">
                {room.name}
              </h1>
              <p className="text-gold/70 text-xs tracking-wide uppercase">
                {room.subtitle}
              </p>
            </div>
            <p className="font-serif text-gold text-3xl font-bold">
              ₹{room.baseRate.toLocaleString("en-IN")}
              <span className="text-cream/40 text-sm font-normal font-sans"> /night</span>
            </p>
          </div>

          <div className="relative w-full h-[320px] md:h-[460px] overflow-hidden mb-10 border border-gold/15">
            <Image
              src={images[0]}
              alt={`${room.name} Room`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
              className="object-cover"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Maximize, v: room.size, l: "Size" },
              { icon: BedDouble, v: room.bed, l: "Bed" },
              { icon: Eye, v: room.view, l: "View" },
              { icon: Users, v: `Max ${room.maxGuests}`, l: "Guests" },
            ].map((s) => (
              <div key={s.l} className="border border-gold/15 p-5 text-center">
                <s.icon className="w-5 h-5 text-gold mx-auto mb-2" />
                <p className="text-cream text-base font-medium">{s.v}</p>
                <p className="text-cream/35 text-xs mt-1 tracking-wide uppercase">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mb-14">
            <h2 className="font-serif text-2xl text-cream font-semibold mb-6">
              Room Amenities
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {room.features.map((f) => (
                <li key={f.label} className="flex items-center gap-3 text-cream/60 text-sm">
                  <Icon name={f.icon} className="w-4 h-4 text-gold shrink-0" />
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-14">
            <Link
              href={`/booking?room=${room.id}`}
              className="btn-gold inline-flex items-center gap-3 px-8 py-4 text-[11px] tracking-[0.2em] uppercase font-medium"
            >
              <span>Book Now</span>
            </Link>
            <a
              href={telLink}
              className="inline-flex items-center gap-2 ml-6 text-gold hover:text-gold-light text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call to Enquire
            </a>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-cream font-semibold mb-6">
              Photos
            </h2>
            <RoomGallery images={images} roomName={room.name} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
