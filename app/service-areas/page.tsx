import { LocationSearch } from "@/components/Interactive";
import { Breadcrumbs, FAQ, Intro, PageHeading, Quote } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Ladder & Scaffolding Rental & Hire Service Areas";
const description = "Find DB Ladders ladder and scaffolding rental and hire coverage across Bangalore and 20 surrounding locations including Whitefield, Hoskote, Malur and Sarjapur.";
export const metadata = pageMetadata(title, description, "/service-areas/");

export default function Page() {
  return <><Breadcrumbs items={[["Service Areas", "/service-areas/"]]} />
    <PageHeading label="OUR SERVICE COVERAGE" title={title} description={description} />
    <section className="section"><div className="wrap"><h2>Find your project location</h2><LocationSearch /></div></section>
    <section className="section band"><div className="wrap faq-layout">
      <Intro label="COVERAGE QUESTIONS" title="Rental enquiries near you">Search only filters the list of locations shown. To enquire, open WhatsApp or call +91 9035553127.</Intro>
      <FAQ questions={[
        ["Which locations do you cover?", "DB Ladders covers Bangalore and 20 nearby locations. Browse the list above for the full service area coverage."],
        ["Can I enquire about equipment outside these areas?", "Contact us by WhatsApp or phone with your location and project details to discuss what is available."],
        ["Do you have physical branches in every location?", "No. These are service areas, not branch addresses. Share your site details when enquiring."],
      ]} />
    </div></section>
    <Quote /></>;
}
