import { Breadcrumbs, FAQ, PageHeading, Quote } from "@/components/UI";
import { faqs } from "@/data/faqs";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "Ladder and Scaffolding Rental FAQs";
const description = "Find answers about equipment types, Bangalore service coverage, rental enquiries, charges and delivery arrangements.";
export const metadata = pageMetadata(title, description, "/faqs/");
export default function Page() {
  return <><Breadcrumbs items={[["FAQs", "/faqs/"]]} /><PageHeading label="RENTAL QUESTIONS" title={title} description={description} />
    <section className="section"><div className="wrap narrow"><FAQ questions={faqs} /></div></section><Quote /></>;
}
