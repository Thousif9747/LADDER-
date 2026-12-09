import { ArrowRight, Building2, CalendarDays, CircleCheck, Factory, HardHat, House, Layers3, MapPin, MessageCircle, Phone, Search, Wrench } from "lucide-react";
import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { type Industry } from "@/data/industries";
import { popularServices } from "@/data/services";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Call, Intro, ProductCard, WhatsApp } from "./UI";
import { Reveal } from "./Interactive";

const heroFacts = [
  [Layers3, "Wide Equipment Range", "Ladders, towers and platforms."],
  [MapPin, "Bangalore-Wide Service", "21 service areas covered."],
  [CalendarDays, "Flexible Rental Enquiries", "Discuss your dates and duration."],
] as const;

export function Hero() {
  return <section className="hero"><div className="wrap hero-grid">
    <Reveal className="hero-copy">
      <span className="eyebrow hero-label"><span /> YOUR HEIGHT ACCESS RENTAL PARTNER</span>
      <h1>Ladder &amp; Scaffolding Rentals <em>in Bangalore</em></h1>
      <p>DB Ladders provides ladder and scaffolding rentals and hire for construction, painting, electrical, maintenance and industrial projects across Bangalore and surrounding locations.</p>
      <div className="actions"><WhatsApp /><Call /></div>
      <a className="text-link hero-link" href="/rental-equipment/">Explore Rental Equipment <ArrowRight size={19} /></a>
    </Reveal>
    <figure className="hero-visual">
      <Reveal><picture><source media="(max-width: 670px)" srcSet="/images/hero-mobile.webp" />
        <img src="/images/hero.webp" alt="Illustrative aluminium ladders and scaffold towers inside a warehouse" width="1344" height="1008" fetchPriority="high" /></picture></Reveal>
      <figcaption>Illustrative equipment</figcaption>
      <div className="hero-facts">{heroFacts.map(([Icon, title, text]) =>
        <div className="hero-fact" key={title}><span className="icon-box"><Icon size={20} aria-hidden="true" /></span>
          <span><strong>{title}</strong><small>{text}</small></span></div>)}</div>
    </figure>
  </div></section>;
}

const benefits = [
  [Layers3, "Wide Equipment Range", "Ladders, scaffold towers and working platforms."],
  [CalendarDays, "Flexible Rental & Hire Enquiries", "Tell us your dates and project requirements."],
  [MapPin, "Local Service Coverage", "Bangalore and surrounding locations."],
  [MessageCircle, "Direct Customer Support", "Talk to our team by phone or WhatsApp."],
] as const;

export function Benefits() {
  return <section className="benefits" aria-label="Rental benefits"><div className="wrap benefits-grid">
    {benefits.map(([Icon, title, description]) => <Reveal key={title}><span className="icon-box"><Icon size={23} /></span>
      <div><h2>{title}</h2><p>{description}</p></div></Reveal>)}
  </div></section>;
}

export function EquipmentGrid() {
  return <div className="grid three">{products.map(product => <Reveal key={product.slug}><ProductCard product={product} /></Reveal>)}</div>;
}

export function AboutSection() {
  return <section className="section band"><div className="wrap split">
    <figure className="about-photo"><Reveal><img src="/images/warehouse-equipment.webp" alt="Illustrative warehouse with ladder and scaffolding equipment" width="520" height="390" loading="lazy" /></Reveal><figcaption>Illustrative equipment</figcaption></figure>
    <Reveal><Intro label="ABOUT DB LADDERS" title="Your Partner for Ladder &amp; Scaffolding Rentals" />
      <p>DB Ladders provides ladder and scaffolding rental solutions for residential, commercial, construction and industrial requirements across Bangalore and nearby locations.</p>
      <p>From aluminium ladders to movable scaffolding, we help customers discuss suitable equipment for their projects through direct phone and WhatsApp support.</p>
      <ul className="checks">{["Multiple equipment categories", "Residential and commercial applications", "Industrial and construction requirements", "Direct customer communication"].map(item =>
        <li key={item}><CircleCheck size={18} />{item}</li>)}</ul>
      <WhatsApp>Talk to Our Team</WhatsApp>
    </Reveal>
  </div></section>;
}

const steps = [
  [Search, "Choose Your Equipment", "Explore the ladder and scaffolding catalogue."],
  [Phone, "Contact Us", "Connect directly through WhatsApp or phone."],
  [Wrench, "Confirm Requirements", "Discuss working height, size, dates, location, availability and charges."],
  [CalendarDays, "Arrange Your Rental", "Confirm rental arrangements directly with DB Ladders."],
] as const;

export function Process() {
  return <section className="section"><div className="wrap">
    <Intro label="HOW RENTAL WORKS" title="From equipment selection to rental" />
    <ol className="grid four process">{steps.map(([Icon, title, description]) => <li key={title}><Reveal>
      <div className="icon-box"><Icon size={23} /></div><h3>{title}</h3><p>{description}</p>
    </Reveal></li>)}</ol>
    <WhatsApp>Get Your Rental Quote</WhatsApp>
  </div></section>;
}

export function CoverageTeaser() {
  return <section className="section coverage"><div className="wrap split">
    <Reveal><Intro label="SERVICE AREAS" title="Across Bangalore and beyond">From Whitefield and Hoskote to Malur and Narasapura, find rental information for your project location.</Intro></Reveal>
    <Reveal><div className="area-chips">{locations.slice(0, 9).map(area => <a href={area.path} key={area.slug}><MapPin size={15} /> {area.name}</a>)}</div>
      <a className="text-link" href="/service-areas/">Explore all 21 service areas <ArrowRight size={18} /></a></Reveal>
  </div></section>;
}

const reasons = [
  [Layers3, "Wide Equipment Range", "Enquire across seven ladder and scaffolding categories."],
  [CalendarDays, "Flexible Rental Enquiries", "Discuss the dates and duration of your project."],
  [MapPin, "Multiple Service Locations", "Find rental coverage information for 21 locations."],
  [MessageCircle, "Direct Communication", "Reach the rental team on WhatsApp or by phone."],
  [Building2, "Residential and Industrial Applications", "Discuss access equipment for projects of different kinds."],
  [CircleCheck, "Convenient Rental Process", "Confirm size, availability and charges directly with our team."],
] as const;
export function WhyChoose() {
  return <section className="section"><div className="wrap"><Intro label="WHY DB LADDERS" title="Rental support for your project" />
    <div className="grid three">{reasons.map(([Icon, title, body]) => <Reveal key={title}><article className="plain-card"><span className="icon-box"><Icon size={21} /></span><h3>{title}</h3><p>{body}</p></article></Reveal>)}</div>
  </div></section>;
}

export const industryIcons: Record<Industry["icon"], typeof HardHat> = {
  hardhat: HardHat, layers: Layers3, wrench: Wrench, house: House, building: Building2, factory: Factory,
};

export function PopularServices() {
  return <section className="section band"><div className="wrap split">
    <Reveal><Intro label="HIRE &amp; RENTAL SERVICES" title="Popular ladder and scaffolding services">
      Tell us the service you need, your working height and rental dates. Our team confirms equipment, availability and charges directly on WhatsApp.
    </Intro><a className="text-link" href="/rental-equipment/">Browse all equipment <ArrowRight size={16} /></a></Reveal>
    <Reveal><div className="service-chips">{popularServices.map(({ label, enquiry }) =>
      <a className="service-chip" key={label} href={getWhatsAppUrl(enquiry)} data-event="whatsapp_click" data-product={enquiry}>
        <CircleCheck size={15} aria-hidden="true" />{label}</a>)}</div>
      <p className="image-note">Sizes and availability are confirmed by our team when you enquire.</p>
    </Reveal>
  </div></section>;
}
