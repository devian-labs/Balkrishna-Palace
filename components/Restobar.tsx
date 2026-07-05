import Image from "next/image";
import { Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { telLink } from "@/lib/site";

export function Restobar() {
  return (
    <section id="restobar" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/assets/restobar/dining-bg.webp"
          alt="Chill & Relax Restobar"
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-dark via-dark/[0.93] to-dark/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          <Reveal className="hidden lg:block relative order-1">
            <Image
              src="/assets/restobar/restobar-6.webp"
              alt="Chill & Relax Restobar Bar Counter"
              width={640}
              height={480}
              className="w-full h-[480px] object-cover"
            />
            <div className="absolute -bottom-4 -right-4 border border-gold/25 w-full h-full pointer-events-none" />
          </Reveal>

          <Reveal className="order-2">
            <div className="ornament mb-6">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
                Rooftop Lounge
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream leading-tight mb-6">
              Chill &amp; Relax
              <br />
              <span className="gold-text italic">Restobar</span>
            </h2>
            <p className="font-garamond text-lg text-cream/60 leading-relaxed mb-5">
              Unwind at our rooftop restobar, where handcrafted cocktails and
              mocktails meet panoramic views of Jeypore. A relaxed, vibrant
              space perfect for evenings with friends or a quiet nightcap.
            </p>
            <p className="font-garamond text-lg text-cream/60 leading-relaxed mb-10">
              From classic favorites to signature house pours, our bartenders
              craft every drink with care, paired with a curated bites menu.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { v: "Rooftop", l: "Setting" },
                { v: "Evenings", l: "Best Time" },
                { v: "Cocktails", l: "& Mocktails" },
              ].map((s) => (
                <div key={s.l} className="border border-gold/20 p-4 text-center">
                  <p className="font-serif text-gold text-2xl font-bold">{s.v}</p>
                  <p className="text-cream/40 text-xs mt-1 tracking-wide">{s.l}</p>
                </div>
              ))}
            </div>

            <a
              href={telLink}
              className="flex items-center gap-3 px-8 py-4 bg-gold text-dark font-semibold text-sm tracking-[0.2em] uppercase w-fit hover:bg-gold-light transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              Reserve Your Table
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
