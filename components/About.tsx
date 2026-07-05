import Link from "next/link";
import Image from "next/image";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          <Reveal className="relative">
            <div className="relative z-10">
              <Image
                src="/assets/hotel/corridor.webp"
                alt="Balkrishna Palace Lobby"
                width={640}
                height={520}
                className="w-full h-[480px] sm:h-[520px] object-cover"
              />
            </div>
            <div className="absolute top-6 left-6 right-[-20px] bottom-[-20px] border border-gold/25 z-0 pointer-events-none" />
          </Reveal>

          <Reveal>
            <div className="ornament mb-6">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
                Our Story
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream leading-tight mb-6">
              A Premium Escape
              <br />
              in <span className="gold-text italic">Jeypore</span>
            </h2>
            <p className="font-garamond text-lg text-cream/60 leading-relaxed mb-5">
              The Balkrishna Palace has stood as Jeypore&apos;s finest hospitality
              destination for over a decade — blending royal opulence with the
              genuine warmth of Odia culture.
            </p>
            <p className="font-garamond text-lg text-cream/60 leading-relaxed mb-10">
              From the lush forests of Koraput district to the vibrant heart of
              Jeypore, our hotel is the gateway to an unforgettable journey. Over
              2,000 guests have given us five-star reviews for our immaculate
              rooms, world-class dining, and an attentive team that truly cares.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-gold/40 pl-4">
                <p className="font-serif text-3xl font-bold text-gold">2,000+</p>
                <p className="text-cream/40 text-sm tracking-wide mt-1">Happy Guests</p>
              </div>
              <div className="border-l-2 border-gold/40 pl-4">
                <p className="font-serif text-3xl font-bold text-gold">4.5 ★</p>
                <p className="text-cream/40 text-sm tracking-wide mt-1">Google Rating</p>
              </div>
            </div>

            <Link
              href="/#rooms"
              className="btn-gold inline-block px-8 py-3 text-[11px] tracking-[0.2em] uppercase"
            >
              <span>Explore Rooms</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
