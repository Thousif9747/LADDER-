import type { MetadataRoute } from "next";
import { absolute, indexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(indexable ? { allow: "/" } : { disallow: "/" }) },
    sitemap: indexable ? absolute("/sitemap.xml") : undefined,
  };
}
