import { Gallery } from "@/components/Interactive";
import { Breadcrumbs, PageHeading, Quote } from "@/components/UI";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "Equipment Gallery";
const description = "Browse illustrative pictures of ladder and scaffolding categories. Contact DB Ladders for photos of available rental equipment.";
export const metadata = pageMetadata(title, description, "/gallery/");
export default function Page() {
  return <><Breadcrumbs items={[["Gallery", "/gallery/"]]} /><PageHeading label="EQUIPMENT PHOTOGRAPHY" title={title} description={description} />
    <section className="section"><div className="wrap"><Gallery /></div></section><Quote /></>;
}
