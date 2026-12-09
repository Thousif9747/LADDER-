import { ArrowRight } from "lucide-react";
import { description } from "@/config/business";
import { AboutSection, Benefits, CoverageTeaser, EquipmentGrid, Hero, IndustriesTeaser, Process, WhyChoose } from "@/components/HomeSections";
import { StructuredData } from "@/components/StructuredData";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FAQ, Intro, MapSection, Quote } from "@/components/UI";
import { faqs } from "@/data/faqs";
import { rentalGuides } from "@/data/rental-guides";
import { localBusiness, organization, website } from "@/lib/schema";
import { metadata as pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("DB Ladders | Ladder & Scaffolding Rental in Bangalore", description, "/");

export default function Home() {
  return <>
    <StructuredData data={organization} /><StructuredData data={localBusiness} /><StructuredData data={website} />
    <Hero /><Benefits />
    <section className="section equipment-section"><div className="wrap">
      <div className="section-row"><Intro label="RENTAL CATALOGUE" title="Find the Right Equipment for Your Project">
        Browse ladders, scaffolding and height access equipment for rent or hire for your next job.
      </Intro><a className="button secondary" href="/rental-equipment/">View all equipment <ArrowRight size={17} /></a></div>
      <p className="image-note">Equipment images are illustrative. Confirm models and availability with our team.</p>
      <EquipmentGrid />
    </div></section>
    <AboutSection /><Process /><IndustriesTeaser /><CoverageTeaser /><WhyChoose />
    <section className="section band"><div className="wrap">
      <div className="section-row"><Intro label="RENTAL GUIDES" title="Plan your rental with our guides">
        Short, practical checklists for choosing equipment and preparing an enquiry.
      </Intro><a className="button secondary" href="/rental-guides/">All guides <ArrowRight size={17} /></a></div>
      <div className="grid three">{rentalGuides.slice(0, 3).map(guide => <article className="plain-card" key={guide.slug}>
        <h2><a href={guide.path}>{guide.title} <ArrowRight size={16} /></a></h2><p>{guide.description}</p>
        <a className="text-link" href={guide.path}>Read guide</a></article>)}</div>
    </div></section>
    <section className="section band"><div className="wrap faq-layout"><Intro label="RENTAL QUESTIONS" title="Frequently asked questions">
      <a className="text-link" href="/faqs/">View all FAQs <ArrowRight size={17} /></a>
    </Intro><FAQ questions={faqs.slice(0, 5)} /></div></section>
    <ReviewsSection /><MapSection /><Quote />
  </>;
}
