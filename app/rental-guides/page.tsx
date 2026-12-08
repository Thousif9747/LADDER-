import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Intro, PageHeading, Quote } from "@/components/UI";
import { Reveal } from "@/components/Interactive";
import { rentalGuides } from "@/data/rental-guides";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Ladder & Scaffolding Rental Guides";
const description = "Practical checklists for choosing ladder and scaffolding rentals, planning access and preparing a rental enquiry with DB Ladders in Bangalore.";
export const metadata = pageMetadata(title, description, "/rental-guides/");

export default function Page() {
  return <>
    <Breadcrumbs items={[["Rental Guides", "/rental-guides/"]]} />
    <PageHeading label="RENTAL GUIDES" title={title} description={description} />
    <section className="section"><div className="wrap">
      <Intro label="PLAN YOUR RENTAL" title="Guides to help you enquire">
        These articles explain how to describe a project and compare equipment. Contact DB Ladders to confirm models, sizes, availability and charges.
      </Intro>
      <div className="grid three">{rentalGuides.map(guide => <Reveal key={guide.slug}>
        <article className="plain-card"><h2><a href={guide.path}>{guide.title} <ArrowRight size={16} /></a></h2><p>{guide.description}</p>
          <a className="text-link" href={guide.path}>Read guide</a></article>
      </Reveal>)}</div>
      <p className="image-note">Guides are general information. Always follow manufacturer instructions and site safety requirements.</p>
    </div></section>
    <Quote />
  </>;
}
