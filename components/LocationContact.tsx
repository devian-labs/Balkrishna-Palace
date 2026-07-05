import { MapPin, Phone, Mail, Instagram, Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site, telLink, whatsappLink } from "@/lib/site";

export function LocationContact() {
  return (
    <section id="contact" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <div className="ornament center mb-4">
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase">Find Us</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
            Location &amp; Contact
          </h2>
          <p className="font-garamond text-lg text-cream/50 max-w-lg mx-auto">
            Conveniently located on NH 26 at the heart of Jeypore, Odisha.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div className="space-y-7 mb-10">
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-cream font-semibold mb-1">Address</p>
                  <p className="font-garamond text-lg text-cream/55 leading-relaxed">
                    {site.address.street}
                    <br />
                    {site.address.locality}, {site.address.region}{" "}
                    {site.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-11 h-11 border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-cream font-semibold mb-1">Phone</p>
                  <a href={telLink} className="font-garamond text-lg text-gold hover:text-gold-light transition-colors">
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-11 h-11 border border-gold/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-cream font-semibold mb-1">Email</p>
                  <a href={`mailto:${site.email}`} className="font-garamond text-lg text-gold hover:text-gold-light transition-colors">
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-11 h-11 border border-gold/30 flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-cream font-semibold mb-1">Instagram</p>
                  <a href={site.social.instagram} target="_blank" rel="noopener" className="font-garamond text-lg text-gold hover:text-gold-light transition-colors">
                    @balkrishna_palace
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={telLink} className="flex items-center gap-2 px-6 py-3 bg-gold text-dark font-semibold text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-colors duration-300">
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a
                href={whatsappLink("Hello! I would like to enquire about The Balkrishna Palace.")}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold hover:border-gold text-sm tracking-[0.15em] uppercase transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
              <a href={site.maps} target="_blank" rel="noopener" className="flex items-center gap-2 px-6 py-3 border border-gold/30 text-cream/60 hover:border-gold hover:text-gold text-sm tracking-[0.15em] uppercase transition-all duration-300">
                <Navigation className="w-4 h-4" /> Directions
              </a>
            </div>
          </Reveal>

          <Reveal className="border border-gold/20 overflow-hidden h-[420px]">
            <iframe
              src="https://maps.google.com/maps?q=The+Balkrishna+Palace,+Parabeda+Chowk,+NH+26,+Jeypore,+Odisha+764001&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Balkrishna Palace Location"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
