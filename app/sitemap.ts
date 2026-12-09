import type { MetadataRoute } from "next";
import { locations } from "@/data/locations";
import { products } from "@/data/products";
import { rentalGuides } from "@/data/rental-guides";
import { absolute, indexable } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const lastModified = new Date();
  const paths = [
    "/", "/about/", "/rental-equipment/", "/service-areas/", "/industries/", "/gallery/", "/faqs/",
    "/contact/", "/privacy-policy/", "/rental-guides/", "/ladder-rental-bangalore/", "/scaffolding-rental-bangalore/",
    ...products.map(p => p.path), ...locations.map(l => l.path), ...rentalGuides.map(g => g.path),
  ];
  return paths.map(path => ({
    url: absolute(path)!,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/rental-equipment/") || path.startsWith("/service-areas/") ? 0.8 : 0.6,
  }));
}
