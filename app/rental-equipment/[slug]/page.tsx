import { notFound } from "next/navigation";
import { Breadcrumbs, Call, FAQ, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { Reveal } from "@/components/Interactive";
import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { metadata } from "@/lib/seo";
import { service } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

async function getProduct({ params }: Props) {
  const { slug } = await params;
  return products.find(product => product.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const product = await getProduct(props);
  return metadata(`${product.name} Rental in Bangalore`, `${product.summary} Call or WhatsApp DB Ladders for sizes, rental charges and availability.`, product.path, product.image);
}

export default async function Page(props: Props) {
  const product = await getProduct(props);
  const name = `${product.name} Rental`;
  const areas = locations.filter(l => l.equipment.includes(product.slug));
  return <>
    <Breadcrumbs items={[["Rental Equipment", "/rental-equipment/"], [name, product.path]]} />
    <StructuredData data={service(name, product.summary, product.path)} />
    <section className="section detail-hero"><div className="wrap split">
      <Reveal>
        <span className="eyebrow">HEIGHT ACCESS EQUIPMENT</span><h1>{name} in Bangalore</h1><p>{product.summary}</p>
        <p className="price">Contact for Rental Price</p><div className="actions"><WhatsApp product={product.name}>Rent {product.name}</WhatsApp><Call /></div>
      </Reveal>
      <figure className="detail-photo"><Reveal><img src={product.image} width="520" height="390" alt={`Illustrative ${product.name.toLowerCase()}`} /></Reveal><figcaption>Illustrative equipment</figcaption></figure>
    </div></section>

    <section className="section"><div className="wrap split top">
      <Reveal>
        <h2>About {product.name.toLowerCase()} rental</h2>
        <p>{product.detail}</p>
        <h2>Common project applications</h2>
        <ul className="tags">{product.applications.map(application => <li key={application}>{application}</li>)}</ul>
        <h2>What to share when you enquire</h2>
        <p>{product.planning}</p>
        <p>Include your preferred rental dates and site location. DB Ladders can confirm available models, dimensions and charges for your requirements.</p>
        <WhatsApp product={product.name}>Ask about size and availability</WhatsApp>
      </Reveal>
      <Reveal>
        <h2>Rental enquiry process</h2>
        <ol className="process-list">
          <li><strong>Choose a category.</strong> Compare the seven rental categories on this site.</li>
          <li><strong>Share your requirements.</strong> Send the working height, site location and dates on WhatsApp or by phone.</li>
          <li><strong>Confirm the details.</strong> Discuss size, availability and charges with the team.</li>
          <li><strong>Arrange the rental.</strong> Confirm rental arrangements directly with DB Ladders.</li>
        </ol>
        <h2>Rental questions</h2>
        <FAQ questions={product.faqs} />
      </Reveal>
    </div></section>

    <section className="section band"><div className="wrap split top">
      <Reveal>
        <h2>Service coverage</h2>
        <p>Ask about {product.name.toLowerCase()} hire across Bangalore and nearby service areas, including:</p>
        <ul className="plain-links">{areas.map(l => <li key={l.slug}><a href={l.path}>{l.name}</a></li>)}</ul>
        <a className="text-link" href="/service-areas/">See all 21 service areas</a>
      </Reveal>
      <Reveal>
        <h2>Related equipment</h2>
        <ul className="plain-links">{products.filter(p => p.slug !== product.slug).map(p => <li key={p.slug}><a href={p.path}>{p.name} Rental</a></li>)}</ul>
      </Reveal>
    </div></section>
  </>;
}
