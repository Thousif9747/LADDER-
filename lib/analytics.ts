// GA4 event names used across the site. Contact clicks are conversion actions,
// not confirmed rentals. No personal message content is sent to analytics.
export const events = {
  pageView: "page_view",
  equipmentPageVisit: "equipment_page_visit",
  whatsappClick: "whatsapp_click",
  callClick: "call_click",
  productEnquiry: "product_enquiry",
  locationEnquiry: "location_enquiry",
  googleMapsClick: "google_maps_click",
  googleProfileClick: "google_profile_click",
  reviewClick: "review_click",
} as const;

export const analyticsStorageKey = "db-ladders-analytics";
export const gaId = process.env.NEXT_PUBLIC_GA_ID;
export const isAnalyticsConfigured = Boolean(gaId && /^G-[A-Z0-9]+$/.test(gaId));
