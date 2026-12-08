import { ArrowRight } from "lucide-react";
import { Breadcrumbs, Call, PageHeading, WhatsApp } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Page not found", "The page you requested could not be found. Browse DB Ladders rental equipment and service areas.", "/404/", undefined, false);

export default function NotFound() {
  return <><Breadcrumbs items={[["Page not found", "/404/"]]} />
    <PageHeading label="404" title="Page not found" description="Find the equipment and service information you need in our rental catalogue." />
    <section className="section"><div className="wrap actions"><a className="button navy" href="/rental-equipment/">Browse equipment <ArrowRight size={18} /></a>
      <a className="button secondary" href="/service-areas/">Service areas</a>
      <WhatsApp>Ask us on WhatsApp</WhatsApp><Call /></div></section></>;
}
