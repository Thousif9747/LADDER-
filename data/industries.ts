export type Industry = {
  name: string;
  description: string;
  icon: "hardhat" | "layers" | "wrench" | "house" | "building" | "factory";
};

export const industries: Industry[] = [
  { name: "Construction Companies", description: "Scaffold enquiries for building work and finishing phases.", icon: "hardhat" },
  { name: "Painting Contractors", description: "Ladders and platforms for interior and exterior painting.", icon: "layers" },
  { name: "Electrical Contractors", description: "Access equipment enquiries for fixtures and installations.", icon: "wrench" },
  { name: "Maintenance Teams", description: "Access for scheduled repairs and inspection work.", icon: "wrench" },
  { name: "Residential Customers", description: "Options for painting, home repairs and general maintenance.", icon: "house" },
  { name: "Commercial Buildings", description: "Equipment enquiries for offices and property maintenance.", icon: "building" },
  { name: "Warehouses", description: "Tower ladders and movable platform enquiries for aisle and bay access.", icon: "factory" },
  { name: "Manufacturing Industries", description: "Access planning for plant maintenance and shutdown work.", icon: "factory" },
  { name: "Interior Designers", description: "Ladders and platforms for fit-outs and finishing.", icon: "house" },
  { name: "Facility Management Companies", description: "Equipment enquiries across multiple work zones and sites.", icon: "building" },
  { name: "Retail Stores", description: "Equipment for fixture changes and storefront upkeep.", icon: "building" },
  { name: "Renovation Contractors", description: "Scaffolding and ladder enquiries for repair and refurbishment.", icon: "hardhat" },
];
