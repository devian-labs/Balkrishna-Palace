import Image from "next/image";
import { Phone, Clock, Users, UtensilsCrossed, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { telLink, whatsappLink } from "@/lib/site";

const highlights = [
  { icon: Clock, title: "Open Daily", sub: "7:00 AM – 11:00 PM" },
  { icon: Users, title: "Groups Welcome", sub: "Family · Corporate · Events" },
  { icon: UtensilsCrossed, title: "Cuisine", sub: "Odia · North Indian · Continental" },
  { icon: Star, title: "Breakfast Buffet", sub: "7:00 AM – 10:00 AM" },
];

export function ReserveTable() {
  return (
    <section id="reserve-table" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #AD7535 0, #AD7535 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="ornament mb-6">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
                Swad Sadan Restaurant
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-5">
              Reserve a Table
            </h2>
            <p className="font-garamond text-lg text-cream/60 leading-relaxed mb-8">
              Beyond the rooms, our restaurant is open to all — guests and walk-ins
              alike. Savour an authentic menu rooted in Odia cuisine alongside
              continental favourites, served in an ambiance of unhurried elegance.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map((h) => (
                <div key={h.title} className="flex items-start gap-3">
                  <h.icon className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-cream text-sm font-medium">{h.title}</p>
                    <p className="text-cream/40 text-xs mt-0.5">{h.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={telLink}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-gold text-dark font-semibold text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                Call to Reserve
              </a>
              <a
                href={whatsappLink(
                  "Hi, I would like to reserve a table at Swad Sadan Restaurant.",
                )}
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white font-semibold text-sm tracking-[0.15em] uppercase hover:bg-[#1ebe5d] transition-colors duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </Reveal>

          <Reveal className="relative hidden lg:block">
            <div className="relative overflow-hidden">
              <Image
                src="/assets/restaurant/restaurant-1.webp"
                alt="Swad Sadan Restaurant"
                width={640}
                height={500}
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-serif text-cream text-base">Walk-ins Welcome</p>
                <p className="font-garamond text-cream/50 text-sm">
                  Open daily · 7:00 AM – 11:00 PM
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 border border-gold/20 w-full h-full pointer-events-none" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
