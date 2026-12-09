import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Call, FAQ, Intro, Quote, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { service } from "@/lib/schema";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Ladder Rental in Bangalore";
const description = "Enquire about ladder rental in Bangalore from DB Ladders. Ask about aluminium, tower, telescopic and extension ladders for painting, electrical and maintenance work. Call 9035553127.";
export const metadata = pageMetadata(title, description, "/ladder-rental-bangalore/");

const ladderProducts = ["aluminium-ladder", "tower-ladder", "telescopic-ladder", "extension-ladder"];

export default function Page() {
  const related = products.filter(product => ladderProducts.includes(product.slug));
  return <>
    <Breadcrumbs items={[["Ladder Rental", "/ladder-rental-bangalore/"]]} />
    <StructuredData data={service(title, description, "/ladder-rental-bangalore/")} />
    <section className="page-heading"><div className="wrap">
      <span className="eyebrow">DB LADDERS · BANGALORE</span><h1>Ladder Rental Services in Bangalore</h1>
      <p>{description}</p>
      <div className="actions"><WhatsApp product="Ladder" location="Bangalore">Get a Ladder Rental Quote</WhatsApp><Call /></div>
    </div></section>

    <section className="section"><div className="wrap split top">
      <div><h2>Choose the right ladder for the job</h2>
        <p>Most ladder enquiries start with the height you need to reach and the space available for setup. A short indoor repair, a storefront sign and a roof-edge job need different equipment, so describe the task before choosing a category.</p>
        <p>DB Ladders accepts enquiries for aluminium ladders, tower ladders, telescopic ladders and extension ladders across Bangalore and nearby locations. Sizes, models and charges are confirmed directly with our team.</p>
        <h2>Common applications</h2>
        <ul className="tags">{["Interior painting", "Electrical fittings", "Residential maintenance", "Commercial upkeep", "Exterior access", "Lighting changes"].map(item => <li key={item}>{item}</li>)}</ul>
        <WhatsApp product="Ladder" location="Bangalore">Ask about ladder availability</WhatsApp>
      </div>
      <div><h2>Ladder categories to enquire about</h2>
        <ul className="plain-links">{related.map(product => <li key={product.slug}><a href={product.path}>{product.name} Rental &amp; Hire <ArrowRight size={15} /></a></li>)}</ul>
        <h2>How to enquire</h2>
        <p>Share the working height, the task, your site location and the rental dates on WhatsApp or by phone. Also mention the access route, doorway widths and ground conditions so the team can discuss a suitable option.</p>
        <a className="text-link" href="/rental-guides/choosing-the-right-ladder/">Read the ladder selection guide <ArrowRight size={16} /></a>
      </div>
    </div></section>

    <section className="section band"><div className="wrap split top">
      <div><Intro label="SERVICE COVERAGE" title="Ladder hire across Bangalore">We accept ladder rental enquiries across Bangalore and surrounding areas, including:</Intro>
        <ul className="plain-links">{locations.slice(0, 8).map(area => <li key={area.slug}><a href={area.path}>{area.name}</a></li>)}</ul>
        <a className="text-link" href="/service-areas/">View all 21 service areas <ArrowRight size={16} /></a></div>
      <div><h2>Ladder rental questions</h2><FAQ questions={[
        ["Do you provide ladder rental in Bangalore?", "Yes. Share your location, working height and dates by WhatsApp or call +91 9035553127 to discuss available ladder options."],
        ["Which ladder should I rent?", "It depends on the height, task and setup space. Our guide explains the main categories, or send your requirements to the team for advice."],
        ["How are ladder rental charges confirmed?", "Charges depend on the equipment and rental period. Send your details by WhatsApp or phone for a quote."],
        ["Can I enquire about ladder hire in Hoskote or Malur?", "Yes. Those locations are in our service coverage. Share your site details when you enquire."],
      ]} /></div>
    </div></section>
    <Quote location="Bangalore" title="Need a ladder on rent in Bangalore?" />
  </>;
}
