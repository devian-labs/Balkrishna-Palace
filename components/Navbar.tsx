"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { site, telLink } from "@/lib/site";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#rooms", label: "Rooms" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#reserve-table", label: "Dining" },
  { href: "/#restobar", label: "Restobar" },
  { href: "/#banquet", label: "Banquet" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-4 transition-all duration-500 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-xl shadow-[0_1px_0_rgba(173,117,53,0.15)] py-3"
          : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label={site.name}>
          <Image
            src="/assets/logo.webp"
            alt={site.name}
            width={120}
            height={48}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-cream/60 hover:text-gold text-[11px] tracking-[0.2em] uppercase transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={telLink}
            className="flex items-center gap-2 text-gold hover:text-gold-light text-sm transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{site.phoneDisplay}</span>
          </a>
          <Link
            href="/booking"
            className="btn-gold px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase font-medium"
          >
            <span>Book Now</span>
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-cream hover:text-gold transition-colors p-1"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-gold/20 space-y-1 pb-2">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-cream/60 hover:text-gold text-[11px] tracking-[0.2em] uppercase transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 flex flex-col gap-3">
            <a href={telLink} className="flex items-center gap-2 text-gold text-sm">
              <Phone className="w-4 h-4" /> {site.phoneDisplay}
            </a>
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="btn-gold inline-block text-center px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-medium"
            >
              <span>Book Your Stay</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
