import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";
import { rooms } from "@/lib/data";
import type { Room } from "@/lib/types";

function RoomCard({ room, delay }: { room: Room; delay: number }) {
  return (
    <Reveal
      delay={delay}
      className={`room-card overflow-hidden group relative ${
        room.featured ? "border border-gold/25" : "border border-gold/10"
      }`}
    >
      {room.featured && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent z-10" />
      )}
      <Link href={`/rooms/${room.id}`} className="block bg-[#111]">
        <div className="relative overflow-hidden h-52">
          <Image
            src={room.image}
            alt={`${room.name} Room`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-3 right-3 bg-dark/80 backdrop-blur-sm text-cream/70 text-[10px] px-2.5 py-1">
            Max {room.maxGuests} Guests
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg text-cream font-semibold mb-0.5">{room.name}</h3>
          <p className="text-gold/70 text-[10px] tracking-wide mb-3">{room.subtitle}</p>

          <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-gold/10">
            <div className="text-center">
              <p className="text-cream/70 text-[10px] font-medium">{room.size}</p>
              <p className="text-cream/35 text-[9px] mt-0.5">Size</p>
            </div>
            <div className="text-center border-x border-gold/10">
              <p className="text-cream/70 text-[10px] font-medium">{room.bed}</p>
              <p className="text-cream/35 text-[9px] mt-0.5">Bed</p>
            </div>
            <div className="text-center">
              <p className="text-cream/70 text-[10px] font-medium">{room.view}</p>
              <p className="text-cream/35 text-[9px] mt-0.5">View</p>
            </div>
          </div>

          <ul className="space-y-1.5 mb-5">
            {room.features.map((f) => (
              <li key={f.label} className="flex items-center gap-2 text-cream/50 text-xs">
                <Icon name={f.icon} className="w-3 h-3 text-gold shrink-0" />
                {f.label}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between mb-4">
            <p className="font-serif text-gold text-xl font-bold">
              ₹{room.baseRate.toLocaleString("en-IN")}
              <span className="text-cream/40 text-xs font-normal font-sans"> /night</span>
            </p>
          </div>

          <span className="btn-gold block text-center py-2.5 text-[10px] tracking-[0.15em] uppercase">
            <span>Book Now</span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Accommodations
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Rooms &amp; Suites
          </h2>
          <p className="font-garamond text-lg text-cream/50 max-w-xl mx-auto">
            Each room is a sanctuary of comfort, thoughtfully appointed for a stay
            you will long remember.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map((r, i) => (
            <RoomCard key={r.id} room={r} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
