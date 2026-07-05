"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { Reveal } from "./Reveal";
import { galleryCategories, galleryImages } from "@/lib/data";
import { site } from "@/lib/site";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length)),
    [],
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, prev, next]);

  let globalIndex = 0;

  return (
    <section id="gallery" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">
              Visual Journey
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Gallery
          </h2>
          <p className="font-garamond text-lg text-cream/50 max-w-lg mx-auto">
            A glimpse into the elegance that awaits you.{" "}
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener"
              className="text-gold hover:text-gold-light transition-colors"
            >
              @balkrishna_palace
            </a>{" "}
            for more.
          </p>
        </Reveal>

        <div className="space-y-14">
          {galleryCategories.map((category) => (
            <div key={category.id}>
              <h3 className="font-serif text-xl md:text-2xl text-gold mb-5">
                {category.label}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {category.images.map((img) => {
                  const i = globalIndex++;
                  return (
                    <button
                      key={img.src}
                      onClick={() => setIndex(i)}
                      className="group relative aspect-[4/3] overflow-hidden cursor-pointer"
                      aria-label={`View ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-dark/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ZoomIn className="w-8 h-8 text-gold" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <Reveal className="text-center mt-14">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-3 px-8 py-3 border border-gold/30 text-cream/60 hover:border-gold hover:text-gold text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
          >
            <Instagram className="w-4 h-4" />
            View More on Instagram
          </a>
        </Reveal>
      </div>

      {open && index !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/96 flex items-center justify-center"
          onClick={close}
        >
          <button
            className="absolute top-5 right-5 text-white/60 hover:text-white z-10 transition-colors"
            onClick={(e) => { e.stopPropagation(); close(); }}
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white z-10 p-2"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white z-10 p-2"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <Image
            src={galleryImages[index].src}
            alt={galleryImages[index].alt}
            width={1400}
            height={1000}
            className="max-w-[88vw] max-h-[88vh] w-auto h-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
