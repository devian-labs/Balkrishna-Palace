import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { site, telLink } from "@/lib/site";

/** Simple solid header for sub-pages (booking, legal). */
export function PageHeader() {
  return (
    <header className="border-b border-gold/15 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label={site.name}>
          <Image src="/assets/logo.webp" alt={site.name} width={110} height={44} className="h-11 w-auto object-contain" priority />
        </Link>
        <a href={telLink} className="flex items-center gap-2 text-gold hover:text-gold-light text-sm transition-colors">
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">{site.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}
