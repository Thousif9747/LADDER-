import { business } from "@/config/business";

export const BUSINESS_PHONE = business.phone;
export const WHATSAPP_NUMBER = business.whatsapp;

export function getWhatsAppUrl(product?: string, location?: string) {
  const request = product
    ? `I am interested in renting or hiring ${product}.`
    : location
      ? `I am looking for ladder or scaffolding rental services in ${location}.`
      : "I would like to enquire about ladder and scaffolding rentals.";
  const message = [
    "Hello DB Ladders,", "", request, "",
    "Please share the available sizes, rental charges and availability.", "",
    `My location: ${location || ""}`, "Required rental duration:", "", "Thank you.",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
