import type { Question } from "./faqs";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string; points?: string[] }[];
  faq: Question;
  products: string[];
  path: string;
};

const guides: readonly Omit<Guide, "path">[] = [
  {
    slug: "choosing-the-right-ladder",
    title: "How to Choose the Right Ladder for Your Project",
    description: "A practical checklist for comparing ladder types before you enquire about a rental in Bangalore.",
    intro: "The right ladder depends on the height you need to reach, how long the work will take and how much space you have at the site. Use these points to prepare a clear enquiry rather than choosing by name alone.",
    sections: [
      { heading: "Start with the task, not the product", body: "Write down what the crew will do and where each work point sits. A single light fitting is a different job from painting a full wall or accessing a roof edge. Group work points by height so you can describe them accurately.", points: ["Interior or exterior work", "Number of separate work points", "Approximate working height", "How many people will use the equipment"] },
      { heading: "Check the access route", body: "Measure the narrowest doorway, stair turn or lift the equipment must pass through. Note floor surface, thresholds and overhead obstructions. This information helps the team discuss a ladder that can actually reach the work area." },
      { heading: "Compare the main options", body: "Aluminium ladders suit everyday maintenance and painting. Telescopic ladders are compact to carry between rooms. Extension ladders cover higher exterior points, and tower ladders suit repeated work at a fixed height. Share the height and setup space on WhatsApp to confirm what is suitable." },
    ],
    faq: ["What information should I send when asking about a ladder?", "Send the task, working height, access route, site location and rental dates by WhatsApp or call +91 9035553127."],
    products: ["aluminium-ladder", "telescopic-ladder", "extension-ladder"],
  },
  {
    slug: "aluminium-ladder-vs-telescopic-ladder",
    title: "Aluminium Ladder vs Telescopic Ladder",
    description: "Understand how a standard aluminium ladder and a telescopic ladder differ for rental work.",
    intro: "Both options are used for interior maintenance, painting and electrical jobs. The difference is usually about how you move and store them rather than the task itself.",
    sections: [
      { heading: "Where an aluminium ladder works well", body: "A standard aluminium ladder is straightforward for a fixed work point where it can stay in place for a session. It is a common choice for home maintenance, shop interiors and office repairs." },
      { heading: "Where a telescopic ladder works well", body: "A telescopic ladder closes down for transport and storage. It suits jobs that move between flats, rooms or short work points, provided the required working height is confirmed before use." },
      { heading: "Confirm the details before use", body: "Ask the team about available models, dimensions and rental charges, then read the manufacturer's instructions and follow site safety rules. Never assume a ladder is suitable without checking its condition and setup space." },
    ],
    faq: ["Which is easier to carry between rooms?", "A telescopic ladder is usually easier to transport and store. Send your height requirement and access details on WhatsApp for a recommendation."],
    products: ["aluminium-ladder", "telescopic-ladder"],
  },
  {
    slug: "types-of-scaffolding",
    title: "Types of Scaffolding Used in Construction",
    description: "A short guide to the scaffolding categories commonly enquired about for building and maintenance work.",
    intro: "Scaffolding is chosen by the shape of the work area, the duration of the job and the condition of the site. These are the broad categories customers usually compare.",
    sections: [
      { heading: "Aluminium scaffolding", body: "Aluminium scaffolding is often used for interior fit-outs, ceiling work and commercial maintenance where a lightweight platform can be moved through a building.", points: ["Interior and ceiling work", "Commercial maintenance", "Shorter fit-out projects"] },
      { heading: "MS scaffolding", body: "Mild steel scaffolding suits construction, renovation and civil work where a platform stays in place over several phases. Site access and staging space are important in the enquiry." },
      { heading: "Movable scaffolding", body: "Movable platforms help a crew reposition as work moves across a building, such as in painting, warehouse maintenance and large interior projects. Describe thresholds and level changes when you ask." },
    ],
    faq: ["How do I decide which scaffolding to rent?", "Share the work area, height, floor condition and dates by WhatsApp or phone. The team can discuss available configurations and charges."],
    products: ["aluminium-scaffolding", "ms-scaffolding", "movable-scaffolding"],
  },
  {
    slug: "aluminium-vs-ms-scaffolding",
    title: "Aluminium Scaffolding vs MS Scaffolding",
    description: "Compare aluminium and mild steel scaffolding for interior, construction and industrial projects.",
    intro: "Both categories provide an elevated working platform. The choice normally depends on where the work happens and how long the platform is needed.",
    sections: [
      { heading: "Interior and commercial work", body: "Aluminium scaffolding is commonly enquired about for ceiling repairs, painting and fit-outs inside finished buildings, where moving equipment through corridors and lifts matters." },
      { heading: "Construction and industrial work", body: "MS scaffolding is often used on building sites, renovations and plant maintenance where the platform remains in position across work phases and the site can support staging." },
      { heading: "Ask before you decide", body: "Send the height, work surface, ground condition and rental dates to the team. They can confirm which configurations are available and what the rental arrangements involve." },
    ],
    faq: ["Which scaffolding is better for a construction site?", "MS scaffolding is commonly used for construction and renovation. Share your site details on WhatsApp or call +91 9035553127 for availability."],
    products: ["aluminium-scaffolding", "ms-scaffolding"],
  },
  {
    slug: "equipment-for-painting-projects",
    title: "Choosing Equipment for Painting Projects",
    description: "How to plan ladder and platform rentals for interior and exterior painting work.",
    intro: "Painting jobs vary from one wall to a full exterior elevation. Planning the access before you enquire helps avoid renting equipment that cannot reach or fit the work area.",
    sections: [
      { heading: "Interior painting", body: "For individual rooms, a compact ladder is often enough. For long ceiling runs or occupied homes with furniture, a movable platform can reduce the number of times the crew has to reposition.", points: ["Room size and ceiling height", "Furniture and floor protection", "Access through doorways and lifts"] },
      { heading: "Exterior painting", body: "Describe the wall height and width, the gap between the building and the boundary, and the ground surface. These details determine whether an extension ladder or a scaffold platform is more practical." },
      { heading: "Confirm rental details", body: "Tell the team your dates and the number of work zones. They can discuss equipment options, charges and rental arrangements directly." },
    ],
    faq: ["What should I measure before enquiring about painting equipment?", "Measure the work height and width, access route and setup space, then send them by WhatsApp or phone."],
    products: ["aluminium-ladder", "movable-scaffolding", "extension-ladder"],
  },
  {
    slug: "scaffolding-rental-enquiry-checklist",
    title: "How to Enquire About Scaffolding Rentals",
    description: "A short checklist of details to share with DB Ladders before confirming a scaffolding rental.",
    intro: "A clear enquiry helps the team discuss availability and charges without repeated follow-up questions. Prepare these details before you contact us.",
    sections: [
      { heading: "Describe the work area", body: "Include the location, the height and width of the area to be accessed, and whether the work is indoors, outdoors or across several elevations." },
      { heading: "Describe the site", body: "Share ground condition, doorway or gate widths, lift dimensions, overhead obstructions and whether the area must remain open to other people.", points: ["Site landmark or address area", "Access route and unloading point", "Floor or ground surface"] },
      { heading: "Share timing and contact details", body: "State your rental dates and approximate duration, then send the enquiry on WhatsApp or call +91 9035553127. Confirm configuration and rental arrangements with the team before use." },
    ],
    faq: ["Can I enquire about short-term scaffolding rental?", "Yes. Share your dates and site details by WhatsApp or phone and the team will confirm what is available."],
    products: ["aluminium-scaffolding", "ms-scaffolding", "movable-scaffolding"],
  },
];

export const rentalGuides: Guide[] = guides.map(guide => ({ ...guide, path: `/rental-guides/${guide.slug}/` }));
