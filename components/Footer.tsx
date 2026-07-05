import Link from "next/link";
import { Instagram, Facebook, Phone } from "lucide-react";
import { otaLinks } from "@/lib/data";
import { site, telLink } from "@/lib/site";

const quickLinks = [
  { href: "/#about", label: "About Us" },
  { href: "/#rooms", label: "Rooms & Suites" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#reserve-table", label: "Dining" },
  { href: "/#restobar", label: "Restobar" },
  { href: "/#banquet", label: "Banquet Hall" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/booking", label: "Book Now" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-dark pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="mb-5">
              <span className="font-serif text-gold text-2xl tracking-[0.2em] uppercase block">
                Balkrishna
              </span>
              <span className="font-garamond text-cream/40 text-xs tracking-[0.35em] uppercase">
                Palace · Jeypore
              </span>
            </div>
            <p className="font-garamond text-base text-cream/40 leading-relaxed mb-5">
              {site.tagline}. Odisha&apos;s premier hospitality destination since 2013.
            </p>
            <p className="text-cream/35 text-xs mb-4 font-garamond">
              <a href={telLink} className="hover:text-gold transition-colors">{site.phoneDisplay}</a>
              <br />
              <a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">{site.email}</a>
            </p>
            <div className="flex gap-3">
              <a href={site.social.instagram} target="_blank" rel="noopener" className="w-9 h-9 border border-gold/20 flex items-center justify-center text-cream/35 hover:text-gold hover:border-gold/50 transition-all" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener" className="w-9 h-9 border border-gold/20 flex items-center justify-center text-cream/35 hover:text-gold hover:border-gold/50 transition-all" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={telLink} className="w-9 h-9 border border-gold/20 flex items-center justify-center text-cream/35 hover:text-gold hover:border-gold/50 transition-all" aria-label="Call">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold text-[10px] tracking-[0.3em] uppercase mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/40 hover:text-gold text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold text-[10px] tracking-[0.3em] uppercase mb-5">Book On</h4>
            <ul className="space-y-2.5">
              {otaLinks.map((ota) => (
                <li key={ota.name}>
                  <a
                    href={ota.href}
                    target="_blank"
                    rel="noopener"
                    className={`text-sm transition-colors ${
                      ota.highlight ? "text-gold hover:text-gold-light" : "text-cream/40 hover:text-gold"
                    }`}
                  >
                    {ota.highlight ? "Direct Booking (Best Rate)" : ota.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-2 text-center md:text-left">
          <p className="text-cream/25 text-xs">
            © {new Date().getFullYear()} The Balkrishna Palace, Jeypore. All rights reserved.{" "}
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy</Link>
            {" · "}
            <Link href="/terms" className="hover:text-gold transition-colors">Terms</Link>
          </p>
          <p className="text-cream/20 text-xs">
            Developed by{" "}
            <a href="https://devianlabs.com" target="_blank" rel="noopener" className="text-gold/40 hover:text-gold transition-colors">
              Devian Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
