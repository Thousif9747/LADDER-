import type { Question } from "./faqs";

type Product = {
  slug: string;
  name: string;
  summary: string;
  detail: string;
  applications: string[];
  planning: string;
  faqs: readonly Question[];
  path: string;
  image: string;
};

const catalogue: readonly (Omit<Product, "path" | "image">)[] = [
  {
    slug: "aluminium-ladder", name: "Aluminium Ladder",
    summary: "A versatile option for painting, electrical work and everyday maintenance.",
    detail: "Aluminium ladders are a practical choice for indoor and outdoor tasks that need straightforward, lightweight access. They are commonly used for wall painting, light fitting, curtain work and general upkeep around homes, offices and shops. Tell us the height you need to reach and the space available for setup, and our team can discuss the options.",
    applications: ["Residential maintenance", "Electrical work", "Painting", "Commercial maintenance"],
    planning: "For indoor repairs and short access tasks, tell us the working height and whether the job needs a freestanding ladder. Include the space available around the work area.",
    faqs: [
      ["Are aluminium ladders suitable for electrical work?", "They are often used for light fitting and maintenance tasks. Confirm the model and follow the manufacturer's instructions and site safety rules before use."],
      ["How do I ask about aluminium ladder rental charges?", "Send your location, working height and rental dates by WhatsApp or call +91 9035553127. Charges depend on the equipment and rental period."],
    ],
  },
  {
    slug: "aluminium-scaffolding", name: "Aluminium Scaffolding",
    summary: "Elevated working platforms for interiors, commercial projects and industrial maintenance.",
    detail: "Aluminium scaffolding provides a work platform for jobs that last longer than a quick ladder task or cover a wider surface. It is used for ceiling repairs, interior fit-outs and maintenance in commercial and industrial buildings. Share the platform height and work area so the team can discuss a suitable configuration.",
    applications: ["Building maintenance", "Interior work", "Commercial projects", "Industrial maintenance"],
    planning: "If the job spans a wider work surface, share the platform height you need, the width of the work area and any access restrictions so the team can discuss a suitable configuration.",
    faqs: [
      ["When should I choose scaffolding instead of a ladder?", "Choose a platform when the work covers a wide area or lasts several sessions. Send the work dimensions and height by WhatsApp for a discussion."],
      ["Can aluminium scaffolding be used indoors?", "Yes, subject to floor condition and available space. Measure doorways and corridors before you enquire."],
    ],
  },
  {
    slug: "ms-scaffolding", name: "MS Scaffolding",
    summary: "Mild steel scaffolding for construction, renovation and civil projects.",
    detail: "Mild steel scaffolding is used where a sturdy working platform is needed for construction, renovation and civil work. It suits phased projects, exterior elevations and sites where equipment remains in place across multiple work sessions. Describe the structure and access route when you enquire.",
    applications: ["Construction sites", "Building renovation", "Civil works", "Industrial projects"],
    planning: "For phased work, outline which elevations need access and how long each phase will run. Share site access and staging details when discussing the scaffold configuration.",
    faqs: [
      ["Is MS scaffolding suitable for construction sites?", "It is commonly used for building and renovation work. Share the elevations, site access and dates to discuss a configuration."],
      ["How are MS scaffolding rentals quoted?", "Send the work area, height and rental duration by WhatsApp or call +91 9035553127 for availability and charges."],
    ],
  },
  {
    slug: "tower-ladder", name: "Tower Ladder",
    summary: "Elevated access for warehouse, factory and commercial maintenance teams.",
    detail: "Tower ladders provide access to fixed elevated points in warehouses, factories and commercial buildings. They are useful where a crew returns to the same work height repeatedly, such as lighting, signage or overhead maintenance. Measure the route to the work area before you enquire.",
    applications: ["Warehouses", "Factories", "Commercial buildings", "Maintenance projects"],
    planning: "Measure the route to the work area before enquiring. Include the narrowest doorway or aisle, any turns, and the height of the point your team needs to reach.",
    faqs: [
      ["Where are tower ladders most useful?", "They suit repeated work at a fixed height, such as high-bay lighting or overhead maintenance in a warehouse or factory."],
      ["What should I check before enquiring?", "Check doorway widths, aisle turns, ceiling obstructions and the working height, then send those details on WhatsApp or by phone."],
    ],
  },
  {
    slug: "telescopic-ladder", name: "Telescopic Ladder",
    summary: "Compact, adjustable access for interior work, installations and general repairs.",
    detail: "Telescopic ladders are easy to transport and store, which makes them useful for jobs that move between rooms or sites. They are often chosen for electrical installations, interior painting and short maintenance tasks where a compact ladder is an advantage.",
    applications: ["Residential maintenance", "Electrical installations", "Interior work", "General repairs"],
    planning: "If storage or transport is limited, ask about the closed length as well as the working height. Mention the proposed setup location and access route.",
    faqs: [
      ["Why choose a telescopic ladder?", "It is compact to carry and store, and can suit work spread across several rooms. Confirm the working height before use."],
      ["Can I ask about rental charges on WhatsApp?", "Yes. Send your location, height requirement and dates to +91 9035553127 on WhatsApp for details."],
    ],
  },
  {
    slug: "extension-ladder", name: "Extension Ladder",
    summary: "Extendable ladders for exterior painting and higher building access requirements.",
    detail: "Extension ladders are used where the work point sits higher than a standard ladder can reach, including exterior painting, roof-side access and building maintenance. Ground condition and the available setup area matter as much as the height, so include both in your enquiry.",
    applications: ["Exterior painting", "Building maintenance", "Roof access", "Electrical maintenance"],
    planning: "Share the height of the access point, ground conditions and the space available for setup. Ask the team to confirm the dimensions and suitability for your task.",
    faqs: [
      ["What details do you need for an extension ladder enquiry?", "Share the work height, ground surface and space for setup, plus the site location and rental dates."],
      ["Are extension ladders suitable for roof access?", "They are commonly used for this kind of work. Confirm the correct angle, footing and manufacturer guidance before use."],
    ],
  },
  {
    slug: "movable-scaffolding", name: "Movable Scaffolding",
    summary: "Repositionable working platforms for painting, renovation and facility upkeep.",
    detail: "Movable scaffolding gives a crew a platform that can be repositioned as work moves across a building. It is used for interior painting, renovation, warehouse maintenance and facility work where the same team covers several zones in one rental period.",
    applications: ["Interior painting", "Commercial maintenance", "Warehouse maintenance", "Renovation projects"],
    planning: "List the work zones and describe the floors, thresholds and changes in level between them. Ask which platform dimensions and configuration suit the site.",
    faqs: [
      ["When is movable scaffolding a good choice?", "When a crew needs to shift between work zones without dismantling a platform each time. Share your floor plan and work heights."],
      ["Do I need level floors for a movable platform?", "Floor condition and thresholds affect suitability. Describe them in your enquiry so the team can discuss the right option."],
    ],
  },
];

export const products: Product[] = catalogue.map(product => ({
  ...product,
  path: `/rental-equipment/${product.slug}/`,
  image: `/images/${product.slug}-rental.webp`,
}));
