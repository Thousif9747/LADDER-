import type { Metadata } from "next";
import { business } from "@/config/business";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const parsedOrigin = configuredOrigin ? new URL(configuredOrigin) : undefined;
export const origin = parsedOrigin?.origin;
export const indexable = Boolean(parsedOrigin?.protocol === "https:" && process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true");

export function absolute(path: string) {
  return origin ? new URL(path, origin).href : undefined;
}

export function metadata(title: string, description: string, path: string, image = "/images/hero.webp", allowIndex = true): Metadata {
  const url = absolute(path);
  const shareImage = absolute(image);
  return {
    title: { absolute: path === "/" ? title : `${title} | ${business.name}` },
    description,
    alternates: url && allowIndex ? { canonical: url } : undefined,
    robots: { index: indexable && allowIndex, follow: indexable },
    openGraph: { title, description, url, type: "website", siteName: business.name, locale: "en_IN",
      images: shareImage ? [{ url: shareImage }] : undefined },
    twitter: { card: "summary_large_image", title, description, images: shareImage ? [shareImage] : undefined },
  };
}
