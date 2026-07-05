import { site } from "@/lib/site";
import { rooms } from "@/lib/data";

/** Structured data: LodgingBusiness + room offers. Server component. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/assets/logo.webp`,
    image: `${site.url}/assets/hero.webp`,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    checkinTime: site.checkinTime,
    checkoutTime: site.checkoutTime,
    starRating: { "@type": "Rating", ratingValue: "4" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(site.rating.value),
      reviewCount: String(site.rating.count),
      bestRating: "5",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    sameAs: [site.social.instagram, site.social.facebook],
    makesOffer: rooms.map((r) => ({
      "@type": "Offer",
      name: r.name,
      priceCurrency: "INR",
      price: r.baseRate,
      availability: "https://schema.org/InStock",
    })),
    amenityFeature: [
      "Free Wi-Fi",
      "Restaurant",
      "Bar",
      "Banquet Hall",
      "Air Conditioning",
      "Room Service",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
