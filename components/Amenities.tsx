import { Reveal } from "./Reveal";
import { Icon } from "./Icon";
import { amenities } from "@/lib/data";

export function Amenities() {
  return (
    <section id="amenities" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Hotel Facilities
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            World-Class Amenities
          </h2>
          <p className="font-garamond text-lg text-cream/50 max-w-lg mx-auto">
            Every detail is crafted to ensure your comfort and delight.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {amenities.map((a, i) => (
            <Reveal
              key={a.label}
              delay={i * 50}
              className="amenity-item border border-gold/10 p-6 text-center"
            >
              <Icon name={a.icon} className="amenity-icon w-8 h-8 mx-auto mb-3 text-cream/35" />
              <p className="text-cream/65 text-sm">{a.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
