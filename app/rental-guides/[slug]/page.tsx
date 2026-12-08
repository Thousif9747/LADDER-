import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs, FAQ, Quote, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { Reveal } from "@/components/Interactive";
import { rentalGuides } from "@/data/rental-guides";
import { products } from "@/data/products";
import { metadata as pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return rentalGuides.map(({ slug }) => ({ slug }));
}

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return rentalGuides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await getGuide(props);
  return pageMetadata(guide.title, guide.description, guide.path);
}

export default async function Page(props: Props) {
  const guide = await getGuide(props);
  const related = products.filter(product => guide.products.includes(product.slug));
  return <>
    <Breadcrumbs items={[["Rental Guides", "/rental-guides/"], [guide.title, guide.path]]} />
    <section className="section"><div className="wrap narrow">
      <span className="eyebrow">DB LADDERS RENTAL GUIDE</span><h1>{guide.title}</h1><p>{guide.intro}</p>
      {guide.sections.map(section => <Reveal key={section.heading}><section>
        <h2>{section.heading}</h2><p>{section.body}</p>
        {section.points && <ul className="checks">{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
      </section></Reveal>)}
      <Reveal><h2>Related rental equipment</h2>
        <ul className="plain-links">{related.map(product => <li key={product.slug}><a href={product.path}>{product.name} Rental <ArrowRight size={15} /></a></li>)}</ul>
        <WhatsApp>Ask DB Ladders about your project</WhatsApp></Reveal>
      <Reveal><h2>Guide questions</h2><FAQ questions={[guide.faq]} /></Reveal>
      <a className="text-link" href="/rental-guides/">All rental guides <ArrowRight size={16} /></a>
    </div></section>
    <Quote />
  </>;
}
