import { AboutSection, Process, WhyChoose } from "@/components/HomeSections";
import { Breadcrumbs, PageHeading, Quote } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "About DB Ladders";
const description = "Meet your height access rental partner for residential, commercial, construction and industrial projects across Bangalore.";
export const metadata = pageMetadata(title, description, "/about/");
export default function Page() {
  return <><Breadcrumbs items={[["About Us", "/about/"]]} /><PageHeading label="ABOUT US" title={title} description={description} />
    <AboutSection /><WhyChoose /><Process /><Quote /></>;
}
