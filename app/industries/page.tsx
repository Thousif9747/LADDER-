import { industryIcons } from "@/components/HomeSections";
import { industries } from "@/data/industries";
import { Breadcrumbs, PageHeading, Quote } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "Industries We Serve";
const description = "Ladder and scaffolding rental enquiries for construction, facilities, painting, electrical contractors and other projects in Bangalore.";
export const metadata = pageMetadata(title, description, "/industries/");
export default function Page() {
  return <><Breadcrumbs items={[["Industries", "/industries/"]]} /><PageHeading label="PROJECT APPLICATIONS" title={title} description={description} />
    <section className="section band"><div className="wrap split">
      <div><h2>Plan access around the job</h2><p>Tell us where your team will work, which points they need to reach and what space is available. Those details help us discuss equipment for everything from a single retail repair to maintenance across several warehouse bays.</p></div>
      <figure className="about-photo"><img src="/images/warehouse-equipment.webp" width="720" height="540" alt="Illustrative warehouse access equipment with a ladder and scaffold tower" loading="lazy" /><figcaption>Illustrative equipment</figcaption></figure>
    </div></section>
    <section className="section"><div className="wrap grid three">{industries.map(({ name, description, icon }) => {
      const Icon = industryIcons[icon];
      return <article className="plain-card" key={name}><span className="icon-box"><Icon size={22} /></span><h2>{name}</h2><p>{description}</p></article>;
    })}</div></section>
    <Quote title="Discuss Your Project Requirements" /></>;
}
