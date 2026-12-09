import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Call, FAQ, Intro, Quote, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { service } from "@/lib/schema";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Scaffolding Rental in Bangalore";
const description = "Enquire about scaffolding rental in Bangalore from DB Ladders. Ask about aluminium, MS and movable scaffolding for construction, renovation and maintenance. Call 9035553127.";
export const metadata = pageMetadata(title, description, "/scaffolding-rental-bangalore/");

const scaffoldProducts = ["aluminium-scaffolding", "ms-scaffolding", "movable-scaffolding"];

export default function Page() {
  const related = products.filter(product => scaffoldProducts.includes(product.slug));
  return <>
    <Breadcrumbs items={[["Scaffolding Rental", "/scaffolding-rental-bangalore/"]]} />
    <StructuredData data={service(title, description, "/scaffolding-rental-bangalore/")} />
    <section className="page-heading"><div className="wrap">
      <span className="eyebrow">DB LADDERS · BANGALORE</span><h1>Scaffolding Rental Services in Bangalore</h1>
      <p>{description}</p>
      <div className="actions"><WhatsApp product="Scaffolding" location="Bangalore">Get a Scaffolding Rental Quote</WhatsApp><Call /></div>
    </div></section>

    <section className="section"><div className="wrap split top">
      <div><h2>Scaffolding for different work areas</h2>
        <p>Scaffolding is chosen by the size of the work surface, how long the platform is needed and the condition of the site. Interior fit-outs, facade repairs and plant maintenance each create different requirements.</p>
        <p>DB Ladders accepts enquiries for aluminium scaffolding, mild steel scaffolding and movable working platforms across Bangalore and nearby locations. Configurations, dimensions and charges are confirmed directly with our team.</p>
        <h2>Common applications</h2>
        <ul className="tags">{["Construction sites", "Building renovation", "Interior fit-outs", "Facade maintenance", "Industrial upkeep", "Warehouse work"].map(item => <li key={item}>{item}</li>)}</ul>
        <WhatsApp product="Scaffolding" location="Bangalore">Ask about scaffolding availability</WhatsApp>
      </div>
      <div><h2>Scaffolding categories to enquire about</h2>
        <ul className="plain-links">{related.map(product => <li key={product.slug}><a href={product.path}>{product.name} Rental &amp; Hire <ArrowRight size={15} /></a></li>)}</ul>
        <h2>How to enquire</h2>
        <p>Share the work area, required platform height, floor condition, access routes and rental dates on WhatsApp or by phone. For phased projects, tell us when each stage needs access.</p>
        <a className="text-link" href="/rental-guides/types-of-scaffolding/">Read the scaffolding types guide <ArrowRight size={16} /></a>
      </div>
    </div></section>

    <section className="section band"><div className="wrap split top">
      <div><Intro label="SERVICE COVERAGE" title="Scaffolding hire across Bangalore">We accept scaffolding rental enquiries across Bangalore and surrounding areas, including:</Intro>
        <ul className="plain-links">{locations.slice(0, 8).map(area => <li key={area.slug}><a href={area.path}>{area.name}</a></li>)}</ul>
        <a className="text-link" href="/service-areas/">View all 21 service areas <ArrowRight size={16} /></a></div>
      <div><h2>Scaffolding rental questions</h2><FAQ questions={[
        ["Do you provide scaffolding rental in Bangalore?", "Yes. Share the work area, height, site access and dates by WhatsApp or call +91 9035553127 to discuss available options."],
        ["Which scaffolding should I choose?", "Aluminium, MS and movable platforms suit different sites. Describe your work area and floor condition, or read our scaffolding guide."],
        ["How are scaffolding rental charges confirmed?", "Send the site details and rental duration by WhatsApp or phone. The team will confirm availability and charges directly."],
        ["Can I enquire about scaffolding hire in Whitefield or Hoskote?", "Yes. Both are in our service coverage. Include your site details when you enquire."],
      ]} /></div>
    </div></section>
    <Quote location="Bangalore" title="Need scaffolding on rent in Bangalore?" />
  </>;
}
