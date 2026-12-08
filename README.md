# DB Ladders

Static Next.js App Router website for ladder and scaffolding rentals. The catalogue sends enquiries to WhatsApp. Equipment and service-area pages render during the build.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

Open http://localhost:3000/ for development or http://127.0.0.1:4173/ for the static preview. The production build writes to `out/`. The public catalogue includes seven equipment categories, 21 individually written service-area pages and six rental guides. All pages are generated as crawlable static HTML.

Content lives in `data/products.ts`, `data/locations.ts`, `data/industries.ts`, `data/faqs.ts`, `data/rental-guides.ts` and `data/reviews.ts`. The reviews list is intentionally empty: add only genuine, authorised testimonials before it renders. Business identity, phone, Google Business Profile and optional URLs are centralised in `config/business.ts`.

## Production deployment

Copy `.env.example` to `.env.local` for a local build or set matching build variables in the hosting dashboard. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin. Set `NEXT_PUBLIC_SITE_INDEXABLE=true` only in the production build environment. The preview defaults emit noindex metadata and disallow crawling. Keep staging behind access controls when possible.

- Netlify reads `netlify.toml` and serves `out/`. Keep static file and directory routing enabled and use the exported `404.html` for unknown paths.
- Vercel can use the Next.js framework preset. If deploying as a generic static project, set the build command to `npm run build` and the output directory to `out`.
- Hostinger can serve the contents of `out/` from the web root. Enable directory index files and configure the server to use `/404.html` with a 404 status for missing URLs.

Attach the approved domain, apply the DNS records the host supplies and enable HTTPS. Configure permanent redirects from alternate hosts to the chosen hostname while preserving paths. Confirm the homepage and deep links return 200, unknown links return 404, redirects terminate at the canonical HTTPS URL and production robots.txt advertises sitemap.xml. [Next.js static export deployment](https://nextjs.org/docs/app/guides/static-exports#deploying)

## Business information and assets

Edit `config/business.ts` for the business identity, contact numbers and any approved public address, hours, map embed or verified review links. Edit `data/` for equipment, coverage, industries, FAQs, guides and reviews. Confirm location descriptions and equipment categories before enabling indexing. Add real equipment photos and approved rental terms when available. The current terms page is a noindex contact notice.

An **English / Kannada switcher** appears in the top bar, mobile menu and footer. It translates the visible UI and main content in the browser, updates `<html lang>` and remembers the choice in localStorage. English remains the crawlable static HTML for search engines; Kannada is applied client-side and is not a separate indexed URL. A separate `/kn/` route tree would be required for indexable Kannada pages.

Structured data includes WebSite, Organization, LocalBusiness (service-area variant without invented address or coordinates), Service, OfferCatalog, BreadcrumbList and FAQPage. The homepage, contact page and detail pages emit these as JSON-LD. Canonicals, Open Graph image/URL and sitemap entries are emitted only when a valid HTTPS `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_SITE_INDEXABLE=true` are supplied at build time; staging builds are noindex by design.

The site uses the supplied Google share link. Verify that an owner can open the share link and confirm the listing name and phone. Supply verified direct Maps, map embed and review URLs in the build environment as applicable. A map iframe appears only when a verified embed URL is configured. Leave a private address out of both visible content and markup. Keep the same business name and phone on the website and existing listings.

The ten WebP assets in `public/images/` were made with built-in ImageGen and are labelled illustrative. The prompts requested a bright industrial warehouse with a silver A-frame ladder, rolling scaffold tower and industrial stair ladder, and a cool-grey commercial catalogue contact sheet with the seven equipment categories. Replace files with approved photographs and update their captions and alt text when ready.

## Google Search Console

1. Add the production domain as a Domain property. Add the supplied TXT value at the domain's DNS provider and verify the property. Keep the verification record after verification. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Submit `sitemap.xml` in Sitemaps. Inspect the homepage, representative equipment pages and key locations such as Hoskote, Malur and Whitefield. Use the live test to confirm crawlability and request indexing for key new or substantially changed pages. [Google Search Console setup](https://developers.google.com/search/docs/monitor-debug/search-console-start)
3. Monitor Page indexing, search impressions, clicks, average position and Core Web Vitals. Investigate crawl errors, conflicting canonicals, soft 404s and unexpected noindex states. Search Console decides which URLs are indexed.
4. Use `seo/keyword-matrix.csv` to track landing-page intent. The 294 rows are keyword hypotheses grouped by page, with no assumed search volume. Track branded variants including DB Ladders, DB Ladder, DBLadders and DB Ladders Bangalore alongside equipment and location searches. Inspect query filters for ladders in Hoskote, ladder rental in Malur, scaffolding rental Whitefield, ladder hire Bangalore and aluminium ladder rental Bangalore.
5. Validate production JSON-LD with Schema Markup Validator and Google Rich Results Test where the type is supported. Check the live HTML for matching visible content, unique titles, descriptions and canonicals. [Google structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Google Business Profile and Maps

Use the existing owner-verified listing. Confirm name and phone, then add the HTTPS website, approved logo and genuine photos. Select the most relevant available rental category and accurate secondary categories. Add the seven equipment rental services, current hours and accurate coverage. Google currently permits up to 20 service areas, so use legitimate geographic grouping if necessary. Use Google’s address visibility rules for service-area businesses. [Business Profile guidelines](https://support.google.com/business/answer/3038177) [Service area settings](https://support.google.com/business/answer/9157481)

Request genuine reviews consistently and respond to them professionally. Record Maps visibility by search location and query because local results vary with relevance, distance and prominence. [Google local ranking guidance](https://support.google.com/business/answer/7091)

## Google Analytics 4

Set `NEXT_PUBLIC_GA_ID` to the web stream measurement ID. Disable enhanced measurement on the GA4 stream to avoid duplicate views and automatic outbound URL collection. The site sends events only after a visitor allows analytics. Declining keeps the analytics script unloaded on a fresh page. Use Analytics settings to change the selection. [Google consent mode guidance](https://developers.google.com/tag-platform/security/concepts/consent-mode)

In DebugView verify `page_view`, `equipment_page_visit`, `whatsapp_click`, `call_click`, `product_enquiry`, `location_enquiry`, `google_maps_click`, `google_profile_click` and `review_click` where configured. Register `product` and `location` as event-scoped custom dimensions if needed. Mark phone and WhatsApp clicks as key events and count them as enquiry actions. Report booked rentals from business records separately.

## First 90 days

| When | Work |
| --- | --- |
| Days 1–7 | Verify HTTPS and redirects, submit the sitemap, inspect key URLs, validate schema, link the business profile and test phone, WhatsApp, performance and analytics. |
| Days 8–30 | Review indexing, add genuine equipment photos and approved policy content, update the profile and check business directory consistency. |
| Days 31–60 | Review query impressions and click-through rates, improve landing pages, add internal links and publish useful reviewed rental guides where there is demand. |
| Days 61–90 | Review local and branded visibility, landing-page performance and enquiries. Improve pages with weak engagement and keep profile information current. |

For each monthly report record indexed pages, organic impressions and clicks, branded/equipment/location query performance, average position, Google Business Profile interactions and website clicks, call and WhatsApp click totals, top landing pages, technical issues and planned improvements. Compare equivalent date windows. Record the city or search location used for Maps observations.

## Launch verification

- Check Chrome, Edge, Firefox and Safari, including Android and iPhone contact behavior on physical devices.
- With JavaScript disabled, check headings, equipment and location content, navigation links and direct enquiry actions.
- Verify product and location messages contain the selected category or area and use the correct number.
- Test keyboard focus, mobile navigation, gallery modal and location search. Verify reduced motion.
- Confirm the Maps destination, review links, booking arrangements and approved content with the owner.
- Measure Lighthouse and field Core Web Vitals after deploying. Target 90+ Lighthouse where practical, LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms.

