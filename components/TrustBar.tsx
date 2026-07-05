import { Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { trustStats } from "@/lib/data";

export function TrustBar() {
  return (
    <div className="border-y border-gold/20 bg-dark/95 backdrop-blur-sm py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
          {trustStats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="flex flex-col items-center text-center"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-gold text-3xl font-bold">
                  {s.value}
                  {s.suffix && (
                    <span className="text-lg font-normal">{s.suffix}</span>
                  )}
                </span>
                {s.star && <Star className="w-4 h-4 text-gold fill-gold mb-0.5" />}
              </div>
              <span className="text-cream/40 text-[10px] tracking-[0.2em] uppercase mt-0.5">
                {s.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
