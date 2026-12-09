import { ArrowRight } from "lucide-react";
import { EquipmentGrid } from "@/components/HomeSections";
import { Breadcrumbs, FAQ, Intro, PageHeading, Quote } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { products } from "@/data/products";
import { offerCatalog } from "@/lib/schema";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Ladder & Scaffolding Rental & Hire Equipment";
const description = "Explore seven ladder and scaffolding rental and hire categories across Bangalore. Enquire directly about ladders, scaffolding and working platforms.";
export const metadata = pageMetadata(title, description, "/rental-equipment/");

export default function Page() {
  return <>
    <Breadcrumbs items={[["Rental Equipment", "/rental-equipment/"]]} />
    <StructuredData data={offerCatalog} />
    <PageHeading label="RENTAL CATALOGUE" title={title} description={description} />
    <section className="section"><div className="wrap"><h2>Browse rental &amp; hire equipment</h2>
      <p className="image-note">Equipment images are illustrative. Confirm models and availability with our team.</p><EquipmentGrid />
      <h2 className="spaced">Equipment rental &amp; hire information</h2>
      <ul className="plain-links">{products.map(product => <li key={product.slug}><a href={product.path}>{product.name} rental &amp; hire information</a></li>)}</ul>
      <a className="text-link" href="/rental-guides/">Read our rental guides <ArrowRight size={16} /></a>
    </div></section>
    <section className="section band"><div className="wrap faq-layout">
      <Intro label="RENTAL QUESTIONS" title="Before you enquire">Send your working height, site location and dates by WhatsApp or call +91 9035553127.</Intro>
      <FAQ questions={[
        ["What equipment can I enquire about?", "DB Ladders accepts rental and hire enquiries for aluminium ladders, aluminium scaffolding, MS scaffolding, tower ladders, telescopic ladders, extension ladders and movable scaffolding."],
        ["How are rental and hire charges confirmed?", "Send the equipment category, site location and rental or hire dates by WhatsApp or phone. The team will confirm charges and availability directly."],
        ["Are rental guides available?", "Yes. Our rental guides explain how to plan access and prepare an enquiry. Read them before contacting the team."],
      ]} />
    </div></section>
    <Quote />
  </>;
}
