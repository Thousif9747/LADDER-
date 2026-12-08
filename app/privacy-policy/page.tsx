import { Breadcrumbs, PageHeading } from "@/components/UI";
import { business } from "@/config/business";
import { metadata as pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Privacy Policy", "How DB Ladders handles rental enquiries, optional website analytics and external contact links.", "/privacy-policy/");
export default function Page() {
  return <><Breadcrumbs items={[["Privacy Policy", "/privacy-policy/"]]} />
    <PageHeading label="DB LADDERS" title="Privacy Policy" description="How information is handled when you visit the website or contact our team." />
    <section className="section"><div className="wrap narrow prose">
      <h2>Rental enquiries</h2><p>If you call or message us, we receive the information you share, such as a phone number, project location or rental dates. We use it to respond to your enquiry and arrange the rental you request.</p>
      <h2>Website analytics</h2><p>If optional Google Analytics is enabled and you allow it, the site sends page views and contact link clicks to Google. Events may include the equipment category or service area selected. The site stores your analytics choice in your browser. You can reopen Analytics settings to change it.</p>
      <h2>External services</h2><p>WhatsApp and Google operate their own services and privacy policies. Opening a link to them is subject to their terms. The website host may process standard connection and request information to serve and protect the website.</p>
      <h2>Privacy questions</h2><p>Call <a href={`tel:${business.phone}`}>{business.phoneLabel}</a> to ask about information you have shared with DB Ladders.</p>
    </div></section></>;
}
