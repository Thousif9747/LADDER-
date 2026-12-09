import { ArrowUpRight, ChevronDown, MapPin, Menu, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { locations } from "@/data/locations";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Brand, Call, WhatsApp } from "./UI";
import { BottomNav } from "./BottomNav";
import { LanguageSwitcher } from "./Language";

const pages = [["Home", "/"], ["About Us", "/about/"], ["Rental Equipment", "/rental-equipment/"],
  ["Service Areas", "/service-areas/"], ["Gallery", "/gallery/"], ["Contact Us", "/contact/"]];

function NavLinks() {
  return <>{pages.map(([label, path]) => {
    const equipment = path === "/rental-equipment/";
    const areas = path === "/service-areas/";
    if (!equipment && !areas) return <a key={path} href={path}>{label}</a>;
    const links = equipment ? products.map(p => [p.name, p.path]) : locations.slice(0, 7).map(l => [l.name, l.path]);
    return <details className="nav-dropdown" key={path}>
      <summary>{label} <ChevronDown size={14} aria-hidden="true" /></summary>
      <div className="dropdown-panel">
        <a href={path}>{equipment ? "View all equipment" : "View all locations"}</a>
        {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
      </div>
    </details>;
  })}</>;
}

export function Header() {
  return <header className="header">
    <div className="topbar"><div className="wrap topbar-inner">
      <span>Ladder &amp; Scaffolding Rentals Across Bangalore</span>
      <div><a href={`tel:${business.phone}`} data-event="call_click"><Phone size={13} />{business.phoneLabel}</a>
      <a href={getWhatsAppUrl()} data-event="whatsapp_click" aria-label="WhatsApp DB Ladders"><MessageCircle size={15} /></a>
      <a href="/service-areas/bangalore/"><MapPin size={14} /> Bangalore</a>
      <LanguageSwitcher compact /></div>
    </div></div>
    <div className="wrap navbar"><Brand />
      <nav className="desktop-nav" aria-label="Main"><NavLinks /></nav>
      <Call className="button navy header-call" />
      <details className="mobile-nav"><summary aria-label="Navigation menu"><Menu /></summary>
        <nav aria-label="Mobile main"><NavLinks /><div className="actions"><Call /><WhatsApp>WhatsApp</WhatsApp><LanguageSwitcher /></div></nav>
      </details>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Brand /><p className="tagline">{business.tagline}</p><p>Ladder and scaffolding rental enquiries for home, commercial and industrial projects across Bangalore.</p></div>
      <div><h2>Explore</h2>{pages.map(([name, path]) => <a key={path} href={path}>{name}</a>)}<a href="/industries/">Industries</a><a href="/faqs/">FAQs</a><a href="/rental-guides/">Rental Guides</a><a href="/ladder-rental-bangalore/">Ladder Rental</a><a href="/scaffolding-rental-bangalore/">Scaffolding Rental</a></div>
      <div><h2>Rental &amp; Hire Equipment</h2>{products.map(product => <a key={product.path} href={product.path}>{product.name}</a>)}</div>
      <div><h2>Contact</h2><Call className="footer-link">{business.phoneLabel}</Call><WhatsApp className="footer-link">WhatsApp DB Ladders</WhatsApp>
        <a href={business.profile} data-event="google_profile_click">Google Business Profile <ArrowUpRight size={14} /></a>
        <a href="/service-areas/">Bangalore and surrounding areas</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} DB Ladders</span><a href="/privacy-policy/">Privacy Policy</a>
      <a href="/rental-terms/">Rental Terms</a><LanguageSwitcher />{business.credit && <span>Designed &amp; Developed by INNOSIFY</span>}</div>
  </div></footer>;
}

export function FloatingContact() {
  return <>
    <BottomNav />
    <aside className="quick-contact" aria-label="Direct contact">
      <a href={`tel:${business.phone}`} data-event="call_click" className="floating-call" title="Call DB Ladders"><Phone size={21} /><span>Call Now</span></a>
      <a href={getWhatsAppUrl()} data-event="whatsapp_click" className="floating-whatsapp" title="WhatsApp DB Ladders"><MessageCircle size={23} /><span>WhatsApp Now</span></a>
    </aside>
  </>;
}
