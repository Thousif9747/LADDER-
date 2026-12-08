import { Breadcrumbs, PageHeading, Quote } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Rental Terms", "Contact DB Ladders to confirm the arrangements for your equipment rental.", "/rental-terms/", undefined, false);
export default function Page() {
  return <><Breadcrumbs items={[["Rental Terms", "/rental-terms/"]]} />
    <PageHeading label="RENTAL ARRANGEMENTS" title="Rental Terms" description="Ask DB Ladders to confirm the details for your specific rental." />
    <section className="section"><div className="wrap narrow"><h2>Confirm arrangements with our team</h2>
      <p>Before arranging your rental, discuss the equipment, rental dates, charges and transport arrangements directly with DB Ladders.</p>
    </div></section><Quote /></>;
}
