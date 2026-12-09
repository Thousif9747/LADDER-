export type Locale = "en" | "kn";

// English HTML stays crawlable for search engines. Switching to Kannada
// translates the visible text in the browser and remembers the choice.
export const dictionary: Record<string, string> = {
  // Navigation and common actions
  Home: "ಮುಖಪುಟ",
  "About Us": "ನಮ್ಮ ಬಗ್ಗೆ",
  "Rental Equipment": "ಬಾಡಿಗೆ ಉಪಕರಣಗಳು",
  "Service Areas": "ಸೇವಾ ಪ್ರದೇಶಗಳು",
  "Service areas": "ಸೇವಾ ಪ್ರದೇಶಗಳು",
  Gallery: "ಗ್ಯಾಲರಿ",
  "Contact Us": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
  Contact: "ಸಂಪರ್ಕ",
  "Call Now": "ಈಗ ಕರೆ ಮಾಡಿ",
  "WhatsApp Now": "ಈಗ WhatsApp ಮಾಡಿ",
  WhatsApp: "WhatsApp",
  "View all equipment": "ಎಲ್ಲಾ ಉಪಕರಣಗಳನ್ನು ನೋಡಿ",
  "View all locations": "ಎಲ್ಲಾ ಸ್ಥಳಗಳನ್ನು ನೋಡಿ",
  "Rental Guides": "ಬಾಡಿಗೆ ಮಾರ್ಗದರ್ಶನ",
  Industries: "ಕೈಗಾರಿಕೆಗಳು",
  FAQs: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
  "Privacy Policy": "ಗೌಪ್ಯತೆ ನೀತಿ",
  "Rental Terms": "ಬಾಡಿಗೆ ನಿಯಮಗಳು",
  "Browse equipment": "ಉಪಕರಣಗಳನ್ನು ನೋಡಿ",
  "Ask us on WhatsApp": "WhatsApp ನಲ್ಲಿ ನಮ್ಮನ್ನು ಕೇಳಿ",
  "Page not found": "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ",
  "All guides": "ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶನ",
  "Read guide": "ಮಾರ್ಗದರ್ಶನ ಓದಿ",
  "See all industries": "ಎಲ್ಲಾ ಕೈಗಾರಿಕೆಗಳನ್ನು ನೋಡಿ",
  "View all FAQs": "ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ",
  "See all service areas": "ಎಲ್ಲಾ ಸೇವಾ ಪ್ರದೇಶಗಳನ್ನು ನೋಡಿ",
  "Explore all 21 service areas": "21 ಸೇವಾ ಪ್ರದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",

  // Top bar and brand
  "Ladder & Scaffolding Rentals Across Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  Bangalore: "ಬೆಂಗಳೂರು",
  Bengaluru: "ಬೆಂಗಳೂರು",
  "HEIGHT ACCESS RENTALS": "ಎತ್ತರ ಪ್ರವೇಶ ಬಾಡಿಗೆ",

  // Hero
  "YOUR HEIGHT ACCESS RENTAL PARTNER": "ನಿಮ್ಮ ಎತ್ತರ ಪ್ರವೇಶ ಬಾಡಿಗೆ ಪಾಲುದಾರ",
  "Ladder & Scaffolding Rentals": "ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "in Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ",
  "DB Ladders provides ladder and scaffolding rentals for construction, painting, electrical, maintenance and industrial projects across Bangalore and surrounding locations.": "DB Ladders ಬೆಂಗಳೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರದೇಶಗಳಲ್ಲಿ ನಿರ್ಮಾಣ, ಬಣ್ಣ, ವಿದ್ಯುತ್, ನಿರ್ವಹಣೆ ಮತ್ತು ಕೈಗಾರಿಕಾ ಯೋಜನೆಗಳಿಗಾಗಿ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ ಸೇವೆಯನ್ನು ಒದಗಿಸುತ್ತದೆ.",
  "Rent on WhatsApp": "WhatsApp ನಲ್ಲಿ ಬಾಡಿಗೆಗೆ ಪಡೆಯಿರಿ",
  "Explore Rental Equipment": "ಬಾಡಿಗೆ ಉಪಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
  "Wide Equipment Range": "ವಿಶಾಲ ಉಪಕರಣ ಶ್ರೇಣಿ",
  "Ladders, towers and platforms.": "ಏಣಿಗಳು, ಗೋಪುರಗಳು ಮತ್ತು ವೇದಿಕೆಗಳು.",
  "Bangalore-Wide Service": "ಬೆಂಗಳೂರು ವ್ಯಾಪಕ ಸೇವೆ",
  "21 service areas covered.": "21 ಸೇವಾ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸೇವೆ.",
  "Flexible Rental Enquiries": "ಹೊಂದಿಕೊಳ್ಳುವ ಬಾಡಿಗೆ ವಿಚಾರಣೆ",
  "Discuss your dates and duration.": "ನಿಮ್ಮ ದಿನಾಂಕ ಮತ್ತು ಅವಧಿಯನ್ನು ಚರ್ಚಿಸಿ.",
  "Illustrative equipment": "ಉದಾಹರಣೆ ಚಿತ್ರ",
  "Wide Range of Rental Equipment": "ವಿಶಾಲ ಬಾಡಿಗೆ ಉಪಕರಣ ಶ್ರೇಣಿ",
  "Ladders, scaffold towers and working platforms.": "ಏಣಿಗಳು, ಸ್ಕ್ಯಾಫೋಲ್ಡ್ ಗೋಪುರಗಳು ಮತ್ತು ಕೆಲಸದ ವೇದಿಕೆಗಳು.",
  "Flexible Rental Requirements": "ಹೊಂದಿಕೊಳ್ಳುವ ಬಾಡಿಗೆ ಅವಶ್ಯಕತೆ",
  "Tell us your dates and project requirements.": "ನಿಮ್ಮ ದಿನಾಂಕ ಮತ್ತು ಯೋಜನೆಯ ಅವಶ್ಯಕತೆಯನ್ನು ತಿಳಿಸಿ.",
  "Local Service Coverage": "ಸ್ಥಳೀಯ ಸೇವಾ ವ್ಯಾಪ್ತಿ",
  "Bangalore and surrounding locations.": "ಬೆಂಗಳೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರದೇಶಗಳು.",
  "Direct Customer Support": "ನೇರ ಗ್ರಾಹಕ ಬೆಂಬಲ",
  "Talk to our team by phone or WhatsApp.": "ಫೋನ್ ಅಥವಾ WhatsApp ನಲ್ಲಿ ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ.",

  // Catalogue
  "Find the Right Equipment for Your Project": "ನಿಮ್ಮ ಯೋಜನೆಗೆ ಸರಿಯಾದ ಉಪಕರಣವನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
  "Browse ladders, scaffolding and height access equipment for your next job.": "ನಿಮ್ಮ ಮುಂದಿನ ಕೆಲಸಕ್ಕಾಗಿ ಏಣಿಗಳು, ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಮತ್ತು ಎತ್ತರ ಪ್ರವೇಶ ಉಪಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "Equipment images are illustrative. Confirm models and availability with our team.": "ಉಪಕರಣ ಚಿತ್ರಗಳು ಉದಾಹರಣೆಯಾಗಿವೆ. ಮಾದರಿ ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿ.",
  "Contact for Rental Price": "ಬಾಡಿಗೆ ಬೆಲೆಗಾಗಿ ಸಂಪರ್ಕಿಸಿ",
  "Browse rental equipment": "ಬಾಡಿಗೆ ಉಪಕರಣಗಳನ್ನು ನೋಡಿ",
  "Equipment information": "ಉಪಕರಣ ಮಾಹಿತಿ",
  "Equipment rental guides": "ಉಪಕರಣ ಬಾಡಿಗೆ ಮಾರ್ಗದರ್ಶನ",

  // About
  "ABOUT DB LADDERS": "DB LADDERS ಬಗ್ಗೆ",
  "Your Partner for Ladder & Scaffolding Rentals": "ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆಗೆ ನಿಮ್ಮ ಪಾಲುದಾರ",
  "DB Ladders provides ladder and scaffolding rental solutions for residential, commercial, construction and industrial requirements across Bangalore and nearby locations.": "DB Ladders ಬೆಂಗಳೂರು ಮತ್ತು ಹತ್ತಿರದ ಪ್ರದೇಶಗಳಲ್ಲಿ ವಸತಿ, ವಾಣಿಜ್ಯ, ನಿರ್ಮಾಣ ಮತ್ತು ಕೈಗಾರಿಕಾ ಅಗತ್ಯಗಳಿಗಾಗಿ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ ಪರಿಹಾರಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",
  "From aluminium ladders to movable scaffolding, we help customers discuss suitable equipment for their projects through direct phone and WhatsApp support.": "ಅಲ್ಯೂಮಿನಿಯಂ ಏಣಿಗಳಿಂದ ಚಲಿಸಬಲ್ಲ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್‍ವರೆಗೆ, ನಾವು ನೇರ ಫೋನ್ ಮತ್ತು WhatsApp ಬೆಂಬಲದ ಮೂಲಕ ಗ್ರಾಹಕರು ತಮ್ಮ ಯೋಜನೆಗೆ ಸೂಕ್ತ ಉಪಕರಣವನ್ನು ಚರ್ಚಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
  "Multiple equipment categories": "ಹಲವು ಉಪಕರಣ ವರ್ಗಗಳು",
  "Residential and commercial applications": "ವಸತಿ ಮತ್ತು ವಾಣಿಜ್ಯ ಬಳಕೆ",
  "Industrial and construction requirements": "ಕೈಗಾರಿಕಾ ಮತ್ತು ನಿರ್ಮಾಣ ಅಗತ್ಯಗಳು",
  "Direct customer communication": "ನೇರ ಗ್ರಾಹಕ ಸಂವಹನ",
  "Talk to Our Team": "ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ",

  // Process
  "HOW RENTAL WORKS": "ಬಾಡಿಗೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  "From equipment selection to rental": "ಉಪಕರಣ ಆಯ್ಕೆಯಿಂದ ಬಾಡಿಗೆಯವರೆಗೆ",
  "Choose Your Equipment": "ನಿಮ್ಮ ಉಪಕರಣದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
  "Explore the ladder and scaffolding catalogue.": "ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
  "Connect directly through WhatsApp or phone.": "WhatsApp ಅಥವಾ ಫೋನ್ ಮೂಲಕ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.",
  "Confirm Requirements": "ಅವಶ್ಯಕತೆಗಳನ್ನು ಖಚಿತಪಡಿಸಿ",
  "Discuss working height, size, dates, location, availability and charges.": "ಕೆಲಸದ ಎತ್ತರ, ಗಾತ್ರ, ದಿನಾಂಕ, ಸ್ಥಳ, ಲಭ್ಯತೆ ಮತ್ತು ಶುಲ್ಕವನ್ನು ಚರ್ಚಿಸಿ.",
  "Arrange Your Rental": "ನಿಮ್ಮ ಬಾಡಿಗೆಯನ್ನು ಏರ್ಪಡಿಸಿ",
  "Confirm rental arrangements directly with DB Ladders.": "ಬಾಡಿಗೆ ವ್ಯವಸ್ಥೆಯನ್ನು DB Ladders ಜೊತೆ ನೇರವಾಗಿ ಖಚಿತಪಡಿಸಿ.",
  "Get Your Rental Quote": "ನಿಮ್ಮ ಬಾಡಿಗೆ ಉಲ್ಲೇಖವನ್ನು ಪಡೆಯಿರಿ",

  // Coverage, industries, reasons
  "SERVICE AREAS": "ಸೇವಾ ಪ್ರದೇಶಗಳು",
  "Across Bangalore and beyond": "ಬೆಂಗಳೂರು ಮತ್ತು ಅದರಾಚೆಗೆ",
  "From Whitefield and Hoskote to Malur and Narasapura, find rental information for your project location.": "Whitefield, Hoskoteಯಿಂದ Malur, Narasapuraವರೆಗೆ ನಿಮ್ಮ ಯೋಜನೆಯ ಸ್ಥಳಕ್ಕಾಗಿ ಬಾಡಿಗೆ ಮಾಹಿತಿಯನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
  "WHY DB LADDERS": "DB LADDERS ಏಕೆ",
  "Rental support for your project": "ನಿಮ್ಮ ಯೋಜನೆಗೆ ಬಾಡಿಗೆ ಬೆಂಬಲ",
  "Enquire across seven ladder and scaffolding categories.": "ಏಳು ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ವರ್ಗಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.",
  "Discuss the dates and duration of your project.": "ನಿಮ್ಮ ಯೋಜನೆಯ ದಿನಾಂಕ ಮತ್ತು ಅವಧಿಯನ್ನು ಚರ್ಚಿಸಿ.",
  "Find rental coverage information for 21 locations.": "21 ಸ್ಥಳಗಳ ಬಾಡಿಗೆ ಸೇವಾ ಮಾಹಿತಿಯನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
  "Reach the rental team on WhatsApp or by phone.": "WhatsApp ಅಥವಾ ಫೋನ್ ಮೂಲಕ ಬಾಡಿಗೆ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  "Discuss access equipment for projects of different kinds.": "ವಿವಿಧ ಯೋಜනೆಗಳಿಗಾಗಿ ಪ್ರವೇಶ ಉಪಕರಣವನ್ನು ಚರ್ಚಿಸಿ.",
  "Confirm size, availability and charges directly with our team.": "ಗಾತ್ರ, ಲಭ್ಯತೆ ಮತ್ತು ಶುಲ್ಕವನ್ನು ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ನೇರವಾಗಿ ಖಚಿತಪಡಿಸಿ.",
  "INDUSTRIES WE SERVE": "ನಾವು ಸೇವೆ ಸಲ್ಲಿಸುವ ಕೈಗಾರಿಕೆಗಳು",
  "Access equipment for many kinds of work": "ಹಲವು ರೀತಿಯ ಕೆಲಸಗಳಿಗಾಗಿ ಪ್ರವೇಶ ಉಪಕರಣ",
  "From construction and painting to facility maintenance and retail fit-outs, tell us about your site and the work your team needs to reach.": "ನಿರ್ಮಾಣ ಮತ್ತು ಬಣ್ಣದಿಂದ ಸೌಲಭ್ಯ ನಿರ್ವಹಣೆ ಮತ್ತು ಚಿಲ್ಲರೆ ವಿನ್ಯಾಸದವರೆಗೆ, ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ನಿಮ್ಮ ತಂಡ ತಲುಪಬೇಕಾದ ಕೆಲಸದ ಬಗ್ಗೆ ತಿಳಿಸಿ.",
  "Discuss Your Project Requirements": "ನಿಮ್ಮ ಯೋಜನೆಯ ಅವಶ್ಯಕತೆಗಳನ್ನು ಚರ್ಚಿಸಿ",
  "Plan access around the job": "ಕೆಲಸಕ್ಕಾಗಿ ಪ್ರವೇಶವನ್ನು ಯೋಜಿಸಿ",

  // Guides and FAQs
  "RENTAL GUIDES": "ಬಾಡಿಗೆ ಮಾರ್ಗದರ್ಶನ",
  "Plan your rental with our guides": "ನಮ್ಮ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ನಿಮ್ಮ ಬಾಡಿಗೆಯನ್ನು ಯೋಜಿಸಿ",
  "Short, practical checklists for choosing equipment and preparing an enquiry.": "ಉಪಕರಣ ಆಯ್ಕೆ ಮತ್ತು ವಿಚಾರಣೆಗಾಗಿ ಸಂಕ್ಷಿಪ್ತ, ಪ್ರಾಯೋಗಿಕ ಪರಿಶೀಲನಾಪಟ್ಟಿಗಳು.",
  "RENTAL QUESTIONS": "ಬಾಡಿಗೆ ಪ್ರಶ್ನೆಗಳು",
  "Frequently asked questions": "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
  "Rental questions": "ಬಾಡಿಗೆ ಪ್ರಶ್ನೆಗಳು",
  "Before you enquire": "ವಿಚಾರಿಸುವ ಮೊದಲು",
  "COVERAGE QUESTIONS": "ಸೇವಾ ಪ್ರಶ್ನೆಗಳು",
  "Rental enquiries near you": "ನಿಮ್ಮ ಹತ್ತಿರದ ಬಾಡಿಗೆ ವಿಚಾರಣೆ",
  "Find your project location": "ನಿಮ್ಮ ಯೋಜನೆಯ ಸ್ಥಳವನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
  "Search a location": "ಸ್ಥಳವನ್ನು ಹುಡುಕಿ",
  "Enquire on WhatsApp": "WhatsApp ನಲ್ಲಿ ವಿಚಾರಿಸಿ",
  "Ask about size and availability": "ಗಾತ್ರ ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು ಕೇಳಿ",

  // Map, quote, footer
  "GOOGLE BUSINESS PROFILE": "GOOGLE ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್",
  "Find DB Ladders on Google Maps": "Google Maps ನಲ್ಲಿ DB Ladders ಅನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
  "View on Google Maps": "Google Maps ನಲ್ಲಿ ನೋಡಿ",
  "Business profile": "ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್",
  "Read Google reviews": "Google ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ",
  "Leave a Google review": "Google ವಿಮರ್ಶೆ ಬರೆಯಿರಿ",
  "Browse coverage": "ಸೇವಾ ವ್ಯಾಪ್ತಿಯನ್ನು ನೋಡಿ",
  "Bangalore and surrounding areas": "ಬೆಂಗಳೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರದೇಶಗಳು",
  "TALK TO DB LADDERS": "DB LADDERS ಜೊತೆ ಮಾತನಾಡಿ",
  "Let’s get your rental arranged.": "ನಿಮ್ಮ ಬಾಡಿಗೆಯನ್ನು ಏರ್ಪಡಿಸೋಣ.",
  "Share your project, working height and rental dates with our team.": "ನಿಮ್ಮ ಯೋಜನೆ, ಕೆಲಸದ ಎತ್ತರ ಮತ್ತು ಬಾಡಿಗೆ ದಿನಾಂಕಗಳನ್ನು ನಮ್ಮ ತಂಡಕ್ಕೆ ತಿಳಿಸಿ.",
  "Get your rental quote": "ನಿಮ್ಮ ಬಾಡಿಗೆ ಉಲ್ಲೇಖವನ್ನು ಪಡೆಯಿರಿ",
  "Explore": "ಪರಿಶೀಲಿಸಿ",
  "Google Business Profile": "Google ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್",
  "Designed & Developed by INNOSIFY": "INNOSIFY ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ",

  // Equipment detail and service pages
  "HEIGHT ACCESS EQUIPMENT": "ಎತ್ತರ ಪ್ರವೇಶ ಉಪಕರಣ",
  "DB LADDERS SERVICE AREA": "DB LADDERS ಸೇವಾ ಪ್ರದೇಶ",
  "Common project applications": "ಸಾಮಾನ್ಯ ಯೋಜನೆಯ ಬಳಕೆ",
  "What to share when you enquire": "ವಿಚಾರಿಸುವಾಗ ಏನು ತಿಳಿಸಬೇಕು",
  "Rental enquiry process": "ಬಾಡಿಗೆ ವಿಚಾರಣೆ ಪ್ರಕ್ರಿಯೆ",
  "Service coverage": "ಸೇವಾ ವ್ಯಾಪ್ತಿ",
  "Related equipment": "ಸಂಬಂಧಿತ ಉಪಕರಣ",
  "All rental categories": "ಎಲ್ಲಾ ಬಾಡಿಗೆ ವರ್ಗಗಳು",
  "Nearby service areas": "ಹತ್ತಿರದ ಸೇವಾ ಪ್ರದೇಶಗಳು",
  "Available ladder and scaffolding categories": "ಲಭ್ಯವಿರುವ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ವರ್ಗಗಳು",
  "Equipment for construction and maintenance projects": "ನಿರ್ಮಾಣ ಮತ್ತು ನಿರ್ವಹಣೆ ಯೋಜನೆಗಳಿಗಾಗಿ ಉಪಕರಣ",
  "How to enquire about rental equipment": "ಬಾಡಿಗೆ ಉಪಕರಣದ ಬಗ್ಗೆ ಹೇಗೆ ವಿಚಾರಿಸುವುದು",
  "Call Us": "ನಮಗೆ ಕರೆ ಮಾಡಿ",
  "WhatsApp Us": "ನಮಗೆ WhatsApp ಮಾಡಿ",
  "Find Us on Google": "Google ನಲ್ಲಿ ನಮ್ಮನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
  "Service area coverage": "ಸೇವಾ ಪ್ರದೇಶದ ವ್ಯಾಪ್ತಿ",

  // Dedicated rental landing pages
  "Ladder Rental": "ಏಣಿ ಬಾಡಿಗೆ",
  "Scaffolding Rental": "ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "Ladder Rental in Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ ಏಣಿ ಬಾಡಿಗೆ",
  "Scaffolding Rental in Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "Ladder Rental Services in Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ ಏಣಿ ಬಾಡಿಗೆ ಸೇವೆಗಳು",
  "Scaffolding Rental Services in Bangalore": "ಬೆಂಗಳೂರಲ್ಲಿ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ ಸೇವೆಗಳು",
  "Ladder Rental Questions": "ಏಣಿ ಬಾಡಿಗೆ ಪ್ರಶ್ನೆಗಳು",
  "Scaffolding Rental Questions": "ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ ಪ್ರಶ್ನೆಗಳು",

  // Popular service terms
  "HIRE & RENTAL SERVICES": "ಹೈರ್ ಮತ್ತು ಬಾಡಿಗೆ ಸೇವೆಗಳು",
  "Popular ladder and scaffolding services": "ಜನಪ್ರಿಯ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಸೇವೆಗಳು",
  "Telescopic ladder hire": "ಟೆಲಿಸ್ಕೋಪಿಕ್ ಏಣಿ ಹೈರ್",
  "Aluminum scaffolding rent": "ಅಲ್ಯೂಮಿನಿಯಂ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "Ladder hire": "ಏಣಿ ಹೈರ್",
  "Scaffolding rental": "ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "Aluminum ladder hire": "ಅಲ್ಯೂಮಿನಿಯಂ ಏಣಿ ಹೈರ್",
  "Tower ladder rent": "ಟವರ್ ಏಣಿ ಬಾಡಿಗೆ",
  "MS scaffolding rental": "MS ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ",
  "Wheel ladder hire": "ಚಕ್ರದ ಏಣಿ ಹೈರ್",
  "30 feet extension ladder rent": "30 ಅಡಿ ವಿಸ್ತರಣೆ ಏಣಿ ಬಾಡಿಗೆ",
  "20 feet Aluminum ladder hire": "20 ಅಡಿ ಅಲ್ಯೂಮಿನಿಯಂ ಏಣಿ ಹೈರ್",

  // Rental & hire wording
  "Flexible Rental & Hire Enquiries": "ಹೊಂದಿಕೊಳ್ಳುವ ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್ ವಿಚಾರಣೆ",
  "Contact for Rental / Hire Charges": "ಬಾಡಿಗೆ / ಹೈರ್ ಶುಲ್ಕಕ್ಕಾಗಿ ಸಂಪರ್ಕಿಸಿ",
  "Rental & Hire Equipment": "ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್ ಉಪಕರಣಗಳು",
  "Browse rental & hire equipment": "ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್ ಉಪಕರಣಗಳನ್ನು ನೋಡಿ",
  "Equipment rental & hire information": "ಉಪಕರಣ ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್ ಮಾಹಿತಿ",
  "Get your rental or hire quote": "ನಿಮ್ಮ ಬಾಡಿಗೆ ಅಥವಾ ಹೈರ್ ಉಲ್ಲೇಖವನ್ನು ಪಡೆಯಿರಿ",

  // Products
  "Aluminium Ladder": "ಅಲ್ಯೂಮಿನಿಯಂ ಏಣಿ",
  "Aluminium Scaffolding": "ಅಲ್ಯೂಮಿನಿಯಂ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್",
  "MS Scaffolding": "MS ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್",
  "Tower Ladder": "ಟವರ್ ಏಣಿ",
  "Telescopic Ladder": "ಟೆಲಿಸ್ಕೋಪಿಕ್ ಏಣಿ",
  "Extension Ladder": "ವಿಸ್ತರಣೆ ಏಣಿ",
  "Movable Scaffolding": "ಚಲಿಸಬಲ್ಲ ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್",
};

const patterns: readonly [RegExp, (match: RegExpMatchArray) => string][] = [
  [/^Rent or Hire (.+)$/i, m => `${m[1]} ಬಾಡಿಗೆ ಅಥವಾ ಹೈರ್`],
  [/^Get Rental & Hire Quote in (.+)$/i, m => `${m[1]} ಗಾಗಿ ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್ ಉಲ್ಲೇಖ`],
  [/^(.+) Rental & Hire in (.+)$/i, m => `${m[2]} ನಲ್ಲಿ ${m[1]} ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್`],
  [/^(.+) Rental & Hire$/i, m => `${m[1]} ಬಾಡಿಗೆ ಮತ್ತು ಹೈರ್`],
  [/^Rent (.+)$/i, m => `${m[1]} ಬಾಡಿಗೆ`],
  [/^Get Rental Quote in (.+)$/i, m => `${m[1]} ಗಾಗಿ ಬಾಡಿಗೆ ಉಲ್ಲೇಖ`],
  [/^Ladder & Scaffolding Rental in (.+)$/i, m => `${m[1]} ನಲ್ಲಿ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ`],
  [/^Ladder and Scaffolding Rental Services in (.+)$/i, m => `${m[1]} ನಲ್ಲಿ ಏಣಿ ಮತ್ತು ಸ್ಕ್ಯಾಫೋಲ್ಡಿಂಗ್ ಬಾಡಿಗೆ ಸೇವೆ`],
  [/^Rental questions for (.+)$/i, m => `${m[1]} ಗಾಗಿ ಬಾಡಿಗೆ ಪ್ರಶ್ನೆಗಳು`],
  [/^Plan your rental in (.+)\.$/i, m => `${m[1]} ನಲ್ಲಿ ನಿಮ್ಮ ಬಾಡಿಗೆಯನ್ನು ಯೋಜಿಸಿ.`],
  [/^Ask about equipment in (.+)$/i, m => `${m[1]} ನಲ್ಲಿ ಉಪಕರಣದ ಬಗ್ಗೆ ಕೇಳಿ`],
  [/^(.+) Rental in (.+)$/i, m => `${m[2]} ನಲ್ಲಿ ${m[1]} ಬಾಡಿಗೆ`],
  [/^(.+) Rental$/i, m => `${m[1]} ಬಾಡಿಗೆ`],
  [/^(.+) hire$/i, m => `${m[1]} ಬಾಡಿಗೆ`],
];

export function translateText(text: string): string | undefined {
  const exact = dictionary[text];
  if (exact) return exact;
  for (const [pattern, replace] of patterns) {
    const match = text.match(pattern);
    if (match) return replace(match);
  }
  return undefined;
}
