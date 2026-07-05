import Link from "next/link";
import Image from "next/image";
import { Phone, Star, ChevronsDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { site, telLink } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/assets/hero.webp"
          alt={`${site.name} — Jeypore, Odisha`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%] md:object-center"
        />
        <div className="absolute inset-0 bg-dark/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/30 via-transparent to-dark/30" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <Reveal className="ornament center mb-6">
          <span className="text-gold text-[10px] tracking-[0.45em] uppercase">
            Jeypore · Odisha
          </span>
        </Reveal>

        <Reveal as="h1" delay={100} className="font-serif font-bold leading-[1.05] mb-5">
          <span className="block text-cream text-5xl sm:text-6xl md:text-7xl lg:text-[88px] tracking-[0.08em] [text-shadow:0_2px_24px_rgba(0,0,0,0.85)]">
            The Balkrishna
          </span>
          <span className="block gold-text font-garamond italic font-normal text-6xl sm:text-7xl md:text-8xl lg:text-[100px]">
            Palace
          </span>
        </Reveal>

        <Reveal as="p" delay={250} className="font-garamond text-lg sm:text-xl md:text-2xl text-cream/80 tracking-[0.15em] mb-10">
          {site.tagline}
        </Reveal>

        <Reveal delay={420} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/booking"
            className="group px-10 py-4 bg-gold text-dark font-semibold text-sm tracking-[0.2em] uppercase relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gold/30"
          >
            <span className="relative z-10">Book Your Stay</span>
            <span className="absolute inset-0 bg-gold-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-0" />
          </Link>
          <a
            href={telLink}
            className="flex items-center gap-3 px-10 py-4 border border-cream/30 text-cream hover:border-gold hover:text-gold text-sm tracking-[0.2em] uppercase transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Call to Book
          </a>
        </Reveal>

        <Reveal delay={600} className="mt-10 flex items-center justify-center gap-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-gold fill-gold" />
            ))}
          </div>
          <span className="text-cream/60 text-sm">4.5 · 2,000+ Google Reviews</span>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator text-gold/50">
        <ChevronsDown className="w-6 h-6" />
      </div>
    </section>
  );
}
