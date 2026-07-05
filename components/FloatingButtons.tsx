import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { telLink, whatsappLink } from "@/lib/site";

export function FloatingButtons() {
  return (
    <>
      <a
        href={whatsappLink("Hello! I would like to book a room at The Balkrishna Palace.")}
        target="_blank"
        rel="noopener"
        className="fixed bottom-24 right-5 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl pulse-green hover:scale-110 transition-transform duration-300"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>
      <a
        href={telLink}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-xl hover:bg-gold-light hover:scale-110 transition-all duration-300"
        title="Call Now"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6 text-dark" />
      </a>
    </>
  );
}
