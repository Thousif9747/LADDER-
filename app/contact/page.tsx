import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs, Call, MapSection, PageHeading, WhatsApp } from "@/components/UI";
import { StructuredData } from "@/components/StructuredData";
import { ReviewsSection } from "@/components/ReviewsSection";
import { business } from "@/config/business";
import { locations } from "@/data/locations";
import { localBusiness } from "@/lib/schema";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "Let’s Discuss Your Rental Requirements";
const description = "Call or WhatsApp DB Ladders on +91 9035553127 for ladder and scaffolding rental enquiries across Bangalore.";
export const metadata = pageMetadata("Contact", description, "/contact/");
export default function Page() {
  return <><Breadcrumbs items={[["Contact", "/contact/"]]} /><StructuredData data={localBusiness} /><PageHeading label="CONTACT DB LADDERS" title={title} description={description} />
    <section className="section"><div className="wrap grid three">
      <article className="plain-card"><div className="icon-box"><Phone size={22} /></div><h2>Call Us</h2><Call>{business.phoneLabel}</Call></article>
      <article className="plain-card"><div className="icon-box"><MessageCircle size={22} /></div><h2>WhatsApp Us</h2><WhatsApp>{business.phoneLabel}</WhatsApp></article>
      <article className="plain-card"><div className="icon-box"><MapPin size={22} /></div><h2>Find Us on Google</h2><a className="button navy" href={business.profile} data-event="google_profile_click">Google Business Profile</a></article>
    </div></section><MapSection />
    <section className="section"><div className="wrap"><h2>Service area coverage</h2><div className="area-chips">
      {locations.map(area => <a key={area.slug} href={area.path}><MapPin size={15} />{area.name}</a>)}</div></div></section>
    <ReviewsSection />
  </>;
}
