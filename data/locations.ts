import type { Question } from "./faqs";

type Area = {
  name: string;
  slug: string;
  focus: string;
  intro: string;
  planning: string;
  project: string;
  equipmentNote: string;
  faq: Question;
  equipment: string[];
  nearby: string[];
  path: string;
};

type Entry = Omit<Area, "equipment" | "nearby" | "path"> & {
  first: string; second: string; nearby: string; other: string;
};

const coverage: Entry[] = [
  {
    name: "Bangalore", slug: "bangalore", focus: "Maintenance across multiple sites",
    intro: "DB Ladders handles ladder and scaffolding hire enquiries across Bengaluru, from single-room painting jobs to maintenance programmes that move between neighbourhoods. Share the address or area for each work point so the right access equipment can be discussed.",
    planning: "List the property addresses and work dates separately for Bengaluru projects that span several neighbourhoods. Include the task and working height for each crew so equipment and rental periods can be discussed site by site.",
    project: "Typical requests include office ceiling repairs, apartment painting, electrical fixture work and retail fit-outs. Jobs in the city often have limited parking and lift access, so mention unloading constraints when you enquire.",
    equipmentNote: "Aluminium ladders suit quick indoor tasks, while movable scaffolding works better where a crew needs to cover a wider ceiling or wall area over several days.",
    faq: ["Can I enquire about ladder hire in central Bangalore?", "Yes. Share the locality, working height and dates by WhatsApp or call +91 9035553127, and the team will discuss suitable equipment and charges."],
    first: "aluminium-ladder", second: "movable-scaffolding", nearby: "whitefield", other: "hsr-layout",
  },
  {
    name: "Whitefield", slug: "whitefield", focus: "Office fit-outs and facility work",
    intro: "Whitefield's office parks and residential layouts generate regular enquiries for ceiling access, lighting repairs and interior fit-outs. DB Ladders discusses ladder and scaffold options around building access rules and work windows.",
    planning: "For office ceiling repairs or painting in Whitefield, confirm the loading entrance, service lift dimensions and facility access window. Share the narrowest section between the unloading area and the work zone.",
    project: "Facility teams often need access across several floors while tenants continue working. Group the tasks by floor and note whether corridors must stay clear during the rental period.",
    equipmentNote: "Aluminium scaffolding gives a stable platform for longer ceiling runs; telescopic ladders are easier to move between rooms and store between shifts.",
    faq: ["Which equipment suits office maintenance in Whitefield?", "For long ceiling runs ask about aluminium scaffolding; for short, moving tasks ask about a telescopic ladder. Share lift dimensions and floor heights for advice."],
    first: "aluminium-scaffolding", second: "telescopic-ladder", nearby: "marathahalli", other: "kr-puram",
  },
  {
    name: "Hoskote", slug: "hoskote", focus: "Warehouse and construction access",
    intro: "Hoskote projects frequently combine warehouse upkeep with active construction work. DB Ladders accepts enquiries for tower ladders and scaffolding that suit high-bay access and phased site work.",
    planning: "For Hoskote warehouse maintenance, share aisle width, floor condition and work-point height. For construction scaffolding, send the phase dates and the space available to stage equipment near the work area.",
    project: "Clients ask about rack-area lighting changes, facade finishing and service installations in new buildings. State whether the surface is completed flooring or an active work zone.",
    equipmentNote: "Tower ladders work well for fixed high-bay points; MS scaffolding is better where the crew needs a longer working platform around a structure.",
    faq: ["What should I share for a Hoskote warehouse enquiry?", "Include the work-point height, aisle width and whether the floor is level. Mention your dates so availability and charges can be confirmed."],
    first: "tower-ladder", second: "ms-scaffolding", nearby: "budigere", other: "malur",
  },
  {
    name: "Malur", slug: "malur", focus: "Factory upkeep and building repairs",
    intro: "Malur's factories and industrial estates create demand for scaffolding during shutdowns and for ladders during routine building repairs. DB Ladders discusses rental periods around maintenance schedules.",
    planning: "For a factory maintenance shutdown in Malur, include the gate or site landmark, the maintenance schedule and the locations where access is needed. For facade renovation, describe the elevations and expected rental duration.",
    project: "Enquiries often cover plant maintenance, exterior wall repairs and civil finishing work. Mention shift timings and whether the equipment must be cleared before the next production run.",
    equipmentNote: "MS scaffolding suits multi-day work on larger elevations; tower ladders suit focused access at a fixed height inside a plant or workshop.",
    faq: ["Do you take scaffolding enquiries in Malur?", "Yes. Share the elevation, site access and shutdown dates by WhatsApp or call +91 9035553127 to discuss options and rental charges."],
    first: "ms-scaffolding", second: "tower-ladder", nearby: "hoskote", other: "narasapura",
  },
  {
    name: "Sarjapur", slug: "sarjapur", focus: "Apartment handovers and renovations",
    intro: "Sarjapur has steady demand from apartment handovers and home renovation work. DB Ladders helps customers compare compact ladders and small platforms where access through lifts and stairwells is limited.",
    planning: "For an apartment handover in Sarjapur, separate interior touch-ups from stairwell or exterior tasks when describing the work. Provide the dimensions of any lift the equipment needs to fit into.",
    project: "Typical jobs include touch-up painting, fitting lights and servicing common areas. State the floor level and whether the work happens inside a completed flat or in a shared stairwell.",
    equipmentNote: "Telescopic ladders are practical for short interior jobs and easy to carry; movable scaffolding suits larger rooms or repeated ceiling work.",
    faq: ["Can I rent a ladder for a Sarjapur apartment?", "Yes. Share the floor, lift size and tasks by WhatsApp or call +91 9035553127 so the team can suggest a suitable option."],
    first: "telescopic-ladder", second: "movable-scaffolding", nearby: "bellandur", other: "attibele",
  },
  {
    name: "Attibele", slug: "attibele", focus: "Workshop and yard maintenance",
    intro: "Attibele customers often work in workshops, yards and smaller commercial buildings. DB Ladders takes enquiries for ladders and scaffolding that can be set up on uneven or open ground.",
    planning: "For workshop repairs in Attibele, confirm whether work is inside a bay or in an outdoor yard. Give the ground surface and access gate width when asking about scaffold or ladder options.",
    project: "Requests include roof-edge repairs, welding-bay maintenance and exterior painting. Mention overhead cables or trees that affect setup.",
    equipmentNote: "Extension ladders suit higher exterior points; MS scaffolding suits work that needs a platform around a structure over more than one session.",
    faq: ["What equipment suits an Attibele workshop?", "Describe the ground surface, gate width and work height. The team can then discuss an extension ladder or scaffold option and confirm charges."],
    first: "extension-ladder", second: "ms-scaffolding", nearby: "chandapura", other: "anekal",
  },
  {
    name: "Anekal", slug: "anekal", focus: "Residential and small commercial repairs",
    intro: "Anekal enquiries are mostly home repainting, small shop repairs and local construction touch-ups. DB Ladders discusses straightforward ladder and scaffolding options for these shorter projects.",
    planning: "When planning repainting or repairs in Anekal, specify whether the work is along one wall, over a stair landing or at several points. Include any tight turns between the entrance and the project area.",
    project: "Jobs often involve single-storey exteriors, stairwell walls and small commercial interiors. Let the team know the number of work points so the rental duration can be estimated.",
    equipmentNote: "Aluminium ladders are easy to position for short wall runs; aluminium scaffolding is useful where a crew works along a longer facade.",
    faq: ["Do you serve Anekal for home painting?", "Yes. Share the work height, wall length and dates by WhatsApp or call +91 9035553127 for an equipment discussion."],
    first: "aluminium-ladder", second: "aluminium-scaffolding", nearby: "attibele", other: "chandapura",
  },
  {
    name: "Marathahalli", slug: "marathahalli", focus: "Shop and office interior maintenance",
    intro: "Marathahalli has dense shopfronts and offices where equipment must pass through narrow entrances. DB Ladders helps customers choose compact access equipment for interior repairs.",
    planning: "For shop lighting or office repairs in Marathahalli, include the ceiling height and the usable floor space after accounting for fixtures. Ask about compact ladder options if equipment needs to pass through a narrow entrance.",
    project: "Customers ask about changing lights, painting feature walls and maintaining signage. Mention whether trading hours restrict when the crew can set up.",
    equipmentNote: "Telescopic ladders are simple to carry through shop doors; aluminium ladders suit maintained, level interiors where a lightweight option is enough.",
    faq: ["Which ladder fits a Marathahalli shop interior?", "Measure the doorway and ceiling height, then send those details on WhatsApp or by phone for a recommendation."],
    first: "telescopic-ladder", second: "aluminium-ladder", nearby: "whitefield", other: "bellandur",
  },
  {
    name: "Bellandur", slug: "bellandur", focus: "Commercial ceiling and corridor work",
    intro: "Bellandur's tech campuses and apartment towers need access equipment that can move between floors without blocking corridors. DB Ladders takes enquiries for platforms and ladders for this kind of work.",
    planning: "For Bellandur building maintenance, group ceiling jobs by floor and note whether corridors must remain clear. Confirm floor finish and any restrictions on wheeled equipment before discussing a platform.",
    project: "Facility requests include ceiling tile replacement, corridor painting and lobby lighting. Tell us which floors are involved and whether the work is continuous or spread over several days.",
    equipmentNote: "Movable scaffolding suits repeated work along corridors; aluminium scaffolding suits longer ceiling sections where the platform can stay set up.",
    faq: ["Can I enquire about a platform for a Bellandur office?", "Yes. Share floor access, corridor width and the tasks by WhatsApp or call +91 9035553127 so availability can be checked."],
    first: "movable-scaffolding", second: "aluminium-scaffolding", nearby: "marathahalli", other: "hsr-layout",
  },
  {
    name: "HSR Layout", slug: "hsr-layout", focus: "Interior painting and home upkeep",
    intro: "HSR Layout homeowners frequently enquire about ladders and small platforms for painting, curtain fitting and routine maintenance inside occupied homes.",
    planning: "For painting in an occupied HSR Layout home, describe where furniture restricts floor space and how the equipment will reach each room. Include high spots such as a duplex void separately from standard ceilings.",
    project: "Jobs range from single-wall touch-ups to full interior repaints and stairwell work. Mention whether the crew must work around furniture and whether parking is available near the entrance.",
    equipmentNote: "Aluminium ladders handle standard ceiling heights; movable scaffolding helps with wide walls or duplex voids where a stable platform reduces repositioning.",
    faq: ["What is useful for painting a duplex in HSR Layout?", "Share the void height and floor layout. The team can discuss a ladder or platform and confirm rental terms on WhatsApp or phone."],
    first: "aluminium-ladder", second: "movable-scaffolding", nearby: "koramangala", other: "bellandur",
  },
  {
    name: "Indiranagar", slug: "indiranagar", focus: "Retail refits and storefront maintenance",
    intro: "Indiranagar retailers and restaurants often need access equipment outside trading hours. DB Ladders discusses ladder hire for signage, interiors and storefront upkeep around those time windows.",
    planning: "If work in Indiranagar must fit between trading hours, share the dates and permitted loading slot. Describe whether access is needed to a storefront sign, an interior ceiling or both.",
    project: "Common enquiries include fascia repairs, lighting changes and interior repainting. Note pavement width and parking restrictions so the setup can be planned.",
    equipmentNote: "Extension ladders suit storefront signage at height; telescopic ladders are easier to store inside a shop between work sessions.",
    faq: ["Can I arrange a short overnight rental in Indiranagar?", "Share your dates and access window by WhatsApp or call +91 9035553127 and the team will confirm what is available."],
    first: "extension-ladder", second: "telescopic-ladder", nearby: "koramangala", other: "banaswadi",
  },
  {
    name: "Koramangala", slug: "koramangala", focus: "Office interiors and residential upgrades",
    intro: "Koramangala has converted offices, independent homes and shared workspaces. DB Ladders accepts enquiries for equipment that works around stair turns and multiple rooms.",
    planning: "For work in a Koramangala converted office or residence, measure stair turns before asking about bulky equipment. Note whether technicians need access at a single point or across several rooms.",
    project: "Customers ask about partition painting, ceiling repairs and exterior wall touch-ups. Share whether the site has a lift and how many crew members will use the equipment.",
    equipmentNote: "Telescopic ladders are easy to move between rooms; movable scaffolding is better where several people work on the same ceiling area.",
    faq: ["Which option suits a Koramangala office fit-out?", "Send the ceiling height, access route and work dates on WhatsApp or by phone to discuss a ladder or platform."],
    first: "telescopic-ladder", second: "movable-scaffolding", nearby: "hsr-layout", other: "indiranagar",
  },
  {
    name: "Chandapura", slug: "chandapura", focus: "Building repairs and site finishing",
    intro: "Chandapura has active building sites alongside finished properties. DB Ladders takes enquiries for scaffolding and ladders used in finishing and repair phases.",
    planning: "For building finishing work in Chandapura, tell us whether the crew will work on a facade, a yard or an indoor area. Share when the site can receive equipment and which surfaces the team will use for setup.",
    project: "Requests include exterior touch-ups, yard repairs and stairwell finishing. Mention the surface condition and whether other contractors share the work area.",
    equipmentNote: "MS scaffolding suits larger facade work; extension ladders suit narrower exterior access points that do not need a full platform.",
    faq: ["Do you provide scaffolding for Chandapura building sites?", "Yes. Share the work elevation, site access and dates by WhatsApp or call +91 9035553127 to discuss options."],
    first: "ms-scaffolding", second: "extension-ladder", nearby: "attibele", other: "anekal",
  },
  {
    name: "KR Puram", slug: "kr-puram", focus: "Electrical installations and property upkeep",
    intro: "KR Puram customers enquire about ladders for electrical fixture work and general building upkeep across homes and small commercial properties.",
    planning: "If a KR Puram job involves several electrical fixtures, identify which points are indoors and which are at exterior height. Include vehicle access or unloading restrictions at the property entrance.",
    project: "Jobs include light fitting, cable runs along walls and exterior maintenance. Group the work points by height to make the equipment discussion simpler.",
    equipmentNote: "Telescopic ladders suit repeated indoor fixture work; extension ladders cover higher exterior points where a bigger reach is required.",
    faq: ["What details help with a KR Puram electrical enquiry?", "List the work points and heights, plus how the equipment will reach the site. Send them on WhatsApp or call +91 9035553127."],
    first: "telescopic-ladder", second: "extension-ladder", nearby: "whitefield", other: "ramamurthy-nagar",
  },
  {
    name: "Hebbal", slug: "hebbal", focus: "Multi-storey facility maintenance",
    intro: "Hebbal's larger facilities need equipment that can be moved between floors and used at different heights. DB Ladders discusses ladder and scaffold options for these multi-level sites.",
    planning: "For a Hebbal facility with multiple floors, describe the service lift and any separate access requirements for the lobby, parking level or outdoor work. Share individual working heights when they differ.",
    project: "Facility teams ask about lobby lighting, external facade access and basement repairs. State whether each job is indoors or outdoors and how crews move between levels.",
    equipmentNote: "Aluminium scaffolding suits longer indoor runs; tower ladders suit taller fixed access points such as atrium or parking-level work.",
    faq: ["Can I discuss equipment for a Hebbal multi-floor site?", "Yes. Send the lift dimensions and work heights by WhatsApp or call +91 9035553127 for a rental discussion."],
    first: "aluminium-scaffolding", second: "tower-ladder", nearby: "devanahalli", other: "hormavu",
  },
  {
    name: "Budigere", slug: "budigere", focus: "Site setup and finishing work",
    intro: "Budigere's developing sites need equipment that can be brought into unfinished buildings and used across different work zones. DB Ladders helps plan ladder and scaffold requirements for this stage of a project.",
    planning: "For new-build or renovation work around Budigere, give a clear site pin or landmark and describe the approach for equipment transport. Share whether the working area is finished flooring or an unfinished site surface.",
    project: "Enquiries cover stairwell finishing, external repairs and internal fitting work. Mention whether power, lighting and a stable staging area are available.",
    equipmentNote: "MS scaffolding suits structural and finishing work on site; aluminium ladders suit quick tasks once interiors are usable.",
    faq: ["What should I share for a Budigere site enquiry?", "Include a landmark, ground condition and the dates equipment is needed. Contact us on WhatsApp or phone for availability."],
    first: "ms-scaffolding", second: "aluminium-ladder", nearby: "hoskote", other: "devanahalli",
  },
  {
    name: "Devanahalli", slug: "devanahalli", focus: "High-bay and commercial maintenance",
    intro: "Devanahalli has warehouses and commercial buildings with tall internal spaces. DB Ladders takes enquiries for access equipment suited to high-bay maintenance and large floor plates.",
    planning: "For high-bay access in Devanahalli, mention overhead obstructions, the location of the loading gate and when the bay can be cleared. Share whether the work is above a fixed station or spread along an aisle.",
    project: "Customers ask about lighting replacement, duct access and ceiling repairs. Note the clear height and whether work can happen while the building remains operational.",
    equipmentNote: "Tower ladders serve fixed elevated points; aluminium scaffolding works where the crew needs a continuous platform along an aisle.",
    faq: ["Which equipment works for a Devanahalli high-bay job?", "Share the clear height and aisle layout on WhatsApp or by phone so the team can discuss a tower ladder or scaffold platform."],
    first: "tower-ladder", second: "aluminium-scaffolding", nearby: "hebbal", other: "budigere",
  },
  {
    name: "Banaswadi", slug: "banaswadi", focus: "Home repairs and neighbourhood retail work",
    intro: "Banaswadi enquiries come from homeowners and small shops working within tight property boundaries. DB Ladders discusses ladders that fit through side entrances and set up inside the plot.",
    planning: "For house repairs or storefront upkeep in Banaswadi, measure the available setup space inside the property boundary. If equipment must pass through a side entrance, include its width and any steps.",
    project: "Work includes wall repairs, exterior painting and shop fixture changes. Mention the boundary wall and overhead lines that could affect ladder positioning.",
    equipmentNote: "Aluminium ladders suit confined home repairs; extension ladders are useful where the work point sits above a boundary or shopfront.",
    faq: ["Can a ladder fit a narrow Banaswadi home?", "Send the entrance width and working height by WhatsApp or call +91 9035553127 and the team will discuss suitable options."],
    first: "aluminium-ladder", second: "extension-ladder", nearby: "hormavu", other: "indiranagar",
  },
  {
    name: "Hormavu", slug: "hormavu", focus: "Apartment common areas and interior work",
    intro: "Hormavu apartment communities need access for common-area repairs as well as interior jobs. DB Ladders accepts enquiries for compact platforms and ladders around shared corridors and landings.",
    planning: "For common-area maintenance in Hormavu, identify each landing, corridor or lobby that requires access. Confirm whether building management has set lift or corridor access times for the crew.",
    project: "Typical requests include staircase painting, lobby lighting and apartment interiors. Tell us whether residents will be moving through the area during the work.",
    equipmentNote: "Movable scaffolding works for repeated landing work; telescopic ladders are convenient for individual flats and short repairs.",
    faq: ["Do you provide equipment for Hormavu apartment common areas?", "Yes. Share the landings, access times and work height by WhatsApp or phone for an equipment discussion."],
    first: "movable-scaffolding", second: "telescopic-ladder", nearby: "banaswadi", other: "ramamurthy-nagar",
  },
  {
    name: "Ramamurthy Nagar", slug: "ramamurthy-nagar", focus: "Household maintenance and exterior touch-ups",
    intro: "Ramamurthy Nagar customers often ask about ladder hire for independent houses, exterior walls and small repair jobs. DB Ladders helps match the reach and setup space to the task.",
    planning: "For exterior work in Ramamurthy Nagar, share the height and width of the face being repaired and the space between the building and the boundary wall. Describe indoor repairs as separate work points.",
    project: "Jobs include exterior repainting, gutter-area access and interior ceiling repairs. Mention the ground surface and whether the pavement or driveway can be used for setup.",
    equipmentNote: "Extension ladders suit taller exterior walls; aluminium ladders are easier to handle for indoor maintenance at standard heights.",
    faq: ["Which ladder suits an exterior wall in Ramamurthy Nagar?", "Share the wall height and available setback space on WhatsApp or by phone for advice on reach and suitability."],
    first: "extension-ladder", second: "aluminium-ladder", nearby: "kr-puram", other: "hormavu",
  },
  {
    name: "Narasapura", slug: "narasapura", focus: "Industrial bays and warehouse projects",
    intro: "Narasapura's industrial layout creates enquiries for platforms and tower ladders used across production bays and warehouses. DB Ladders discusses requirements around shift times and bay access.",
    planning: "For Narasapura industrial work, provide the site gate and bay identifier, shift times and any available clearance. Include whether the platform must serve several bays or one fixed maintenance point.",
    project: "Customers ask about machine-area maintenance, rack access and large interior repaints. State whether the floor is level and whether the area can be closed during rental.",
    equipmentNote: "Movable scaffolding suits work that shifts between bays; tower ladders suit a fixed elevated point that several crew members use in turn.",
    faq: ["What details do you need for a Narasapura bay enquiry?", "Include the gate, bay number, shift window and work height by WhatsApp or phone so availability and charges can be confirmed."],
    first: "movable-scaffolding", second: "tower-ladder", nearby: "malur", other: "hoskote",
  },
];

export const locations: Area[] = coverage.map(area => ({
  ...area,
  equipment: [area.first, area.second],
  nearby: [area.nearby, area.other],
  path: `/service-areas/${area.slug}/`,
}));
