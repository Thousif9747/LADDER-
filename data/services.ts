export type ServiceTerm = {
  label: string;
  enquiry: string;
};

// Popular wording customers use when enquiring. These are enquiry terms,
// not separate products or confirmed stock/size claims.
export const popularServices: ServiceTerm[] = [
  { label: "Telescopic ladder hire", enquiry: "Telescopic ladder" },
  { label: "Aluminum scaffolding rent", enquiry: "Aluminium scaffolding" },
  { label: "Ladder hire", enquiry: "Ladder" },
  { label: "Scaffolding rental", enquiry: "Scaffolding" },
  { label: "Aluminum ladder hire", enquiry: "Aluminium ladder" },
  { label: "Tower ladder rent", enquiry: "Tower ladder" },
  { label: "MS scaffolding rental", enquiry: "MS scaffolding" },
  { label: "Wheel ladder hire", enquiry: "Wheel ladder / movable scaffolding" },
  { label: "30 feet extension ladder rent", enquiry: "30 feet extension ladder" },
  { label: "20 feet Aluminum ladder hire", enquiry: "20 feet aluminium ladder" },
];
