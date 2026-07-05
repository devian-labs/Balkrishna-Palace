import Link from "next/link";
import Image from "next/image";
import { Phone, CalendarCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { otaLinks } from "@/lib/data";
import { telLink, whatsappLink, site } from "@/lib/site";

export function BookingPlatforms() {
  return (
    <section id="booking" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Reservations
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Book Your Stay
          </h2>
          <p className="font-garamond text-lg text-cream/50 max-w-xl mx-auto">
            Book online instantly with secure payment, or choose your preferred
            method. Best rates guaranteed on direct booking.
          </p>
        </Reveal>

        {/* Primary CTA — direct online booking */}
        <Reveal delay={80} className="flex justify-center mb-8">
          <Link
            href="/booking"
            className="group flex items-center gap-3 px-10 py-5 bg-gold text-dark font-semibold tracking-[0.15em] uppercase transition-all duration-300 hover:bg-gold-light hover:shadow-xl hover:shadow-gold/25"
          >
            <CalendarCheck className="w-5 h-5" />
            Book Direct Online
          </Link>
        </Reveal>

        <Reveal delay={120} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
          <a
            href={telLink}
            className="flex items-center gap-3 px-10 py-5 border border-gold/40 text-gold tracking-[0.15em] uppercase hover:bg-gold hover:text-dark transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink(
              "Hello! I would like to book a room at The Balkrishna Palace.",
            )}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-3 px-10 py-5 bg-[#25D366] text-white font-semibold tracking-[0.15em] uppercase hover:bg-[#1ebe5d] transition-colors duration-300"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WhatsApp Us
          </a>
        </Reveal>

        <Reveal className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gold/10" />
          <p className="text-cream/35 text-[10px] tracking-[0.3em] uppercase shrink-0">
            Or book via your preferred platform
          </p>
          <div className="flex-1 h-px bg-gold/10" />
        </Reveal>

        <Reveal delay={150} className="grid grid-cols-4 lg:grid-cols-7 gap-3">
          {otaLinks.map((ota) => (
            <a
              key={ota.name}
              href={ota.href}
              target="_blank"
              rel="noopener"
              className={`booking-card p-4 flex flex-col items-center gap-2 text-center bg-[#0D0D0D] ${
                ota.highlight ? "border border-gold/35" : "border border-gold/10"
              }`}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
                {ota.logo ? (
                  <Image
                    src={ota.logo}
                    alt={ota.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                  </span>
                )}
              </div>
              <p className="text-cream text-xs font-semibold tracking-wide">{ota.name}</p>
              <p className={`text-[10px] ${ota.highlight ? "text-gold" : "text-cream/35"}`}>
                {ota.note}
              </p>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
