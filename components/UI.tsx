import { ArrowRight, ChevronRight, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { business } from "@/config/business";
import type { Question } from "@/data/faqs";
import { products } from "@/data/products";
import { absolute } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { faqSchema } from "@/lib/schema";
import { StructuredData } from "./StructuredData";

export function Brand() {
  return <a className="brand" href="/" aria-label="DB Ladders home">
    <img src="/favicon.svg" alt="" width="42" height="42" />
    <span>DB<span className="brand-accent"> LADDERS</span><small>HEIGHT ACCESS RENTALS</small></span>
  </a>;
}

export function WhatsApp({ children = "Rent on WhatsApp", product, location, className = "button primary" }:
  { children?: ReactNode; product?: string; location?: string; className?: string }) {
  return <a className={className} href={getWhatsAppUrl(product, location)}
    data-event="whatsapp_click" data-product={product} data-location={location}>
    <MessageCircle aria-hidden="true" size={18} /> {children}
  </a>;
}

export function Call({ children = "Call Now", className = "button secondary" }: { children?: ReactNode; className?: string }) {
  return <a className={className} href={`tel:${business.phone}`} data-event="call_click">
    <Phone aria-hidden="true" size={17} /> {children}
  </a>;
}

export function Intro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export function Breadcrumbs({ items }: { items: readonly (readonly [string, string])[] }) {
  const crumbs = [["Home", "/"], ...items];
  return <nav className="wrap crumbs" aria-label="Breadcrumb">
    <ol>{crumbs.map(([name, url], i) => <li key={url}>{i > 0 && <ChevronRight size={13} aria-hidden="true" />}
      {i === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <a href={url}>{name}</a>}
    </li>)}</ol>
    {absolute("/") && <StructuredData data={{ "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, url], i) =>
      ({ "@type": "ListItem", position: i + 1, name, item: absolute(url) })) }} />}
  </nav>;
}

export function PageHeading({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="page-heading"><div className="wrap"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{description}</p></div></div>;
}

export function ProductCard({ product }: { product: (typeof products)[number] }) {
  return <article className="product-card">
    <a className="product-link" href={getWhatsAppUrl(product.name)} data-event="whatsapp_click" data-product={product.name}>
      <div className="product-photo"><img src={product.image} alt={`Illustrative ${product.name.toLowerCase()}`} width="520" height="390" loading="lazy" /></div>
      <div className="product-copy"><h3>{product.name} Rental &amp; Hire</h3><p>{product.summary}</p>
        <ul className="tags">{product.applications.map(application => <li key={application}>{application}</li>)}</ul>
        <p className="price">Contact for Rental / Hire Charges</p>
        <span className="button product-action"><MessageCircle size={17} aria-hidden="true" /> Rent or Hire {product.name}<ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </a>
  </article>;
}

export function FAQ({ questions, schema = true }: { questions: readonly Question[]; schema?: boolean }) {
  return <div className="faq">
    {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    {schema && <StructuredData data={faqSchema(questions)} />}
  </div>;
}

export function Quote({ location, title = "Let’s get your rental arranged." }: { location?: string; title?: string }) {
  return <section className="wrap quote-section"><div className="quote">
    <div><span className="eyebrow">TALK TO DB LADDERS</span><h2>{title}</h2><p>Share your project, working height and rental or hire dates with our team.</p></div>
    <div className="actions"><WhatsApp location={location}>Get your rental or hire quote</WhatsApp><Call /></div>
  </div></section>;
}

export function MapSection() {
  return <section className="section band"><div className="wrap split">
    <div><Intro label="GOOGLE BUSINESS PROFILE" title="Find DB Ladders on Google Maps">{business.publicAddress || business.region}</Intro>
      <p><a href={`tel:${business.phone}`} data-event="call_click">{business.phoneLabel}</a>{business.hours && ` · ${business.hours}`}</p>
      <div className="actions">
        <a className="button navy" href={business.maps || business.profile} data-event="google_maps_click"><MapPin size={17} /> View on Google Maps</a>
        <a className="text-link" href={business.profile} data-event="google_profile_click">Business profile <ArrowRight size={16} /></a>
      </div>
      <div className="actions"><Call /><WhatsApp>WhatsApp us</WhatsApp>
        {business.reviews && <a className="text-link" href={business.reviews} data-event="review_click">Read Google reviews</a>}
        {business.leaveReview && <a className="text-link" href={business.leaveReview} data-event="review_click">Leave a Google review</a>}
      </div>
    </div>
    {business.mapEmbed
      ? <iframe className="map" src={business.mapEmbed} title="DB Ladders on Google Maps" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      : <div className="map-placeholder"><MapPin size={46} aria-hidden="true" /><span>Bangalore and surrounding areas</span><a href="/service-areas/">Browse coverage <ArrowRight size={16} /></a></div>}
  </div></section>;
}
