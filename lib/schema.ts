import { business, description } from "@/config/business";
import { locations } from "@/data/locations";
import { products } from "@/data/products";
import type { Question } from "@/data/faqs";
import { absolute } from "@/lib/seo";

const areaServed = locations.map(({ name }) => ({ "@type": "Place", name }));
const provider = { "@type": "Organization", name: business.name, telephone: business.phone, url: absolute("/") };

export const offerCatalog = {
  "@type": "OfferCatalog", name: "Ladder and scaffolding rentals",
  itemListElement: products.map(({ name, path }) => ({
    "@type": "Offer", itemOffered: { "@type": "Service", name: `${name} Rental`, url: absolute(path) },
  })),
};

export const organization = {
  ...provider, description, logo: absolute("/dbd-logo.png"),
  sameAs: business.maps ? [business.maps] : undefined,
  areaServed,
  hasOfferCatalog: offerCatalog,
};

// Service-area business: no public street address, geo coordinates or hours are published,
// so none are invented here. Only verified identity and coverage are marked up.
export const localBusiness = {
  "@type": "LocalBusiness",
  name: business.name,
  telephone: business.phone,
  url: absolute("/"),
  description,
  image: absolute("/images/hero.webp"),
  logo: absolute("/dbd-logo.png"),
  sameAs: business.profile ? [business.profile, ...(business.maps ? [business.maps] : [])] : undefined,
  areaServed,
  hasOfferCatalog: offerCatalog,
};

export const website = { "@type": "WebSite", name: business.name, alternateName: ["DB Ladder", "DBLadders", "DBLadder"], url: absolute("/") };

export function service(name: string, description: string, path: string, area?: string) {
  return { "@type": "Service", name, description, url: absolute(path), provider,
    areaServed: area ? [{ "@type": "Place", name: area }] : areaServed };
}

export function faqSchema(questions: readonly Question[]) {
  return { "@type": "FAQPage", mainEntity: questions.map(([name, text]) => ({
    "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
  })) };
}
