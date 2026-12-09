import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs, Call, FAQ, Quote, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { Reveal } from "@/components/Interactive";
import { locations } from "@/data/locations";
import { products } from "@/data/products";
import { metadata } from "@/lib/seo";
import { service } from "@/lib/schema";

type Props = { params: Promise<{ location: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map(({ slug }) => ({ location: slug }));
}

async function getLocation({ params }: Props) {
  const { location } = await params;
  return locations.find(area => area.slug === location) ?? notFound();
}
function title(name: string) { return `Ladder & Scaffolding Rental & Hire in ${name}`; }

export async function generateMetadata(props: Props) {
  const area = await getLocation(props);
  return metadata(title(area.name), `${area.intro} Call DB Ladders on 9035553127.`, area.path);
}

export default async function Page(props: Props) {
  const area = await getLocation(props);
  const relevant = products.filter(product => area.equipment.includes(product.slug));
  return <>
    <Breadcrumbs items={[["Service Areas", "/service-areas/"], [area.name, area.path]]} />
    <StructuredData data={service(title(area.name), area.intro, area.path, area.name)} />
    <section className="page-heading"><div className="wrap">
      <span className="eyebrow">DB LADDERS SERVICE AREA</span><h1>{title(area.name)}</h1>
      <p>{area.intro}</p>
      <div className="actions"><WhatsApp location={area.name}>Get Rental &amp; Hire Quote in {area.name}</WhatsApp><Call /></div>
    </div></section>

    <section className="section"><div className="wrap split top">
      <Reveal>
        <h2>Ladder and scaffolding services in {area.name}</h2>
        <p>{area.intro}</p>
        <h2>{relevant[0]?.name} Rental in {area.name}</h2>
        <p>{relevant[0]?.detail}</p>
        <h2>Scaffolding Rental Services in {area.name}</h2>
        <p>{area.project}</p>
      </Reveal>
      <Reveal>
        <h2>Equipment for construction and maintenance projects</h2>
        <p>{area.equipmentNote}</p>
        <h2>How to enquire about rental equipment</h2>
        <p>{area.planning}</p>
        <p>Share your dates and working height by WhatsApp or call +91 9035553127. The team can confirm suitable equipment, charges and rental arrangements.</p>
        <WhatsApp location={area.name}>Ask about equipment in {area.name}</WhatsApp>
      </Reveal>
    </div></section>

    <section className="section band"><div className="wrap split top">
      <Reveal>
        <h2>Available ladder and scaffolding categories</h2>
        <p>These rental categories are available to discuss for projects in {area.name}.</p>
        <div className="compact-list">{relevant.map(product => <article className="compact-card" key={product.slug}>
          <h3><a href={product.path}>{product.name} Rental &amp; Hire in {area.name} <ArrowRight size={16} /></a></h3>
          <p>{product.summary}</p>
          <WhatsApp className="text-link" product={product.name} location={area.name}>Enquire on WhatsApp</WhatsApp>
        </article>)}</div>
        <h2>Frequently asked questions</h2>
        <FAQ questions={[
          area.faq,
          ["How do I confirm hire availability?", "Send your rental or hire dates, site landmark and working height by WhatsApp or call +91 9035553127. The team can confirm suitable equipment, charges and rental arrangements."],
        ]} />
      </Reveal>
      <Reveal>
        <h2>All rental categories</h2>
        <ul className="plain-links">{products.map(product => <li key={product.slug}><a href={product.path}>{product.name} Rental &amp; Hire</a></li>)}</ul>
        <h2>Nearby service areas</h2>
        <ul className="plain-links">{locations.filter(l => area.nearby.includes(l.slug)).map(l => <li key={l.slug}><a href={l.path}>{l.name}</a></li>)}</ul>
        <a href="/service-areas/" className="text-link">Browse all 21 service areas <ArrowRight size={16} /></a>
      </Reveal>
    </div></section>
    <Quote location={area.name} title={`Plan your rental in ${area.name}.`} />
  </>;
}
