"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Search, X, ZoomIn } from "lucide-react";
import { locations } from "@/data/locations";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    whileInView={reduced ? undefined : { y: [9, 0] }}
    viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45 }}>
    {children}
  </motion.div>;
}

export function LocationSearch() {
  const [query, setQuery] = useState("");
  const matches = locations.filter(({ name, slug }) =>
    `${name} ${slug} ${slug === "bangalore" ? "Bengaluru" : ""}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <label className="search"><Search size={20} aria-hidden="true" /><input type="search" value={query}
      onChange={event => setQuery(event.target.value)} placeholder="Search a location" aria-label="Search service areas" /></label>
    <p className="result-count" aria-live="polite">{matches.length} service {matches.length === 1 ? "area" : "areas"}</p>
    <div className="location-grid">{matches.map(({ name, path, focus }) => <article className="location-card" key={path}>
      <div className="icon-box"><MapPin size={20} aria-hidden="true" /></div><div><h3><a href={path}>{name}</a></h3><p>{focus}</p>
      <a href={getWhatsAppUrl(undefined, name)} data-location={name} data-event="whatsapp_click" className="text-link">Enquire on WhatsApp <ArrowRight size={15} /></a></div>
    </article>)}</div>
    {matches.length === 0 && <p>Try a nearby location or contact us to discuss your site.</p>}
  </>;
}

export function Gallery() {
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<(typeof products)[number]>();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  return <>
    <div className="filters" aria-label="Equipment category">
      {[["all", "All equipment"], ...products.map(p => [p.slug, p.name])].map(([slug, name]) =>
        <button className="filter" type="button" onClick={() => setCategory(slug)} key={slug} aria-pressed={category === slug}>{name}</button>)}
    </div>
    <Reveal><div className="grid three gallery">{products.filter(p => category === "all" || p.slug === category).map(product =>
      <button type="button" key={product.slug} onClick={() => setSelected(product)}>
        <img src={product.image} alt={`Illustrative ${product.name.toLowerCase()}`} width="520" height="390" loading="lazy" />
        <span>{product.name}<ZoomIn size={19} aria-hidden="true" /></span>
      </button>)}</div></Reveal>
    <dialog ref={dialog} className="lightbox" onClose={() => setSelected(undefined)} aria-label={selected?.name || "Equipment preview"}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      {selected && <div><button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} autoFocus><X /></button>
        <img src={selected.image} alt={`Illustrative ${selected.name.toLowerCase()}`} width="520" height="390" />
        <p>{selected.name} · Illustrative image</p></div>}
    </dialog>
  </>;
}
