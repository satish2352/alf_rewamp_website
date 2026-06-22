import type { ProductCategory } from "@/types";

// Top-level product categories from the reference.
export const productCategories = [
  "Chassis",
  "Hydroformed Parts",
  "Suspension Assemblies / Parts",
  "Stampings",
  "Hot Stamped Parts",
  "Loadbodies",
] as const;

// Vehicle platforms from the reference (real ALF marketing visuals).
export const vehicleSegments: ProductCategory[] = [
  {
    id: "scv",
    tag: "SCV / Light Trucks",
    title: "Welded Frames for Light Commercial",
    description: "C-in-C · Hydroformed · Tubular construction.",
    image: "/images/alf/wp97a3a7ac.png",
  },
  {
    id: "suv",
    tag: "SUV",
    title: "SUV Welded Frames",
    description: "C-in-C and Tubular variants.",
    image: "/images/alf/wp59f10bff.png",
  },
  {
    id: "crossover",
    tag: "Crossover",
    title: "Front Cradle, K-Frame, Sub-Frame",
    description: "Rear Cradle / Rear Twist Beam · Links · LCA · UCA.",
    image: "/images/alf/wpb9b021ca.png",
  },
  {
    id: "lcv",
    tag: "LCV",
    title: "Light Commercial Vehicles",
    description: "Bolted / Riveted construction.",
    image: "/images/alf/wp970527ee.png",
  },
  {
    id: "tractor",
    tag: "Tractor",
    title: "Sub-assemblies, BIW Parts, Cabins",
    description: "Complete tractor BIW & chassis subassemblies.",
    image: "/images/alf/wp2b27331c.png",
  },
  {
    id: "ev-3w",
    tag: "EV-3 Wheeler",
    title: "Lightweight EV Frames",
    description: "Purpose-built frames for electric 3-wheeler platforms.",
    image: "/images/alf/wp1cd4cdb7.png",
  },
];

// Chassis sub-assembly components (real ALF component photos).
export const chassisComponents = [
  { code: "Cradle",  label: "Engine & Rear",      image: "/images/alf/wp70589eda.png" },
  { code: "K Frame", label: "Sub-Frame",          image: "/images/alf/wpb7a81242.png" },
  { code: "RTB",     label: "Rear Twist Beam",    image: "/images/alf/wpcaec7999.png" },
  { code: "UCA",     label: "Upper Control Arm",  image: "/images/alf/wp4b5c5669.png" },
  { code: "CCB",     label: "Cross Car Beam",     image: "/images/alf/wpe7c635c2.png" },
  { code: "LCA",     label: "Lower Control Arm",  image: "/images/alf/wp8b376371.png" },
];

// Hydroformed components
export const hydroformedComponents = [
  "Trailing Arms",
  "Suspension Links",
  "Cradles (Engine & Rear)",
  "Cross Members",
  "Side Members",
  "Roof Rails",
];

// Hot stamped (PHS) components
export const hotStampedComponents = [
  "B Pillar",
  "Side Impact Beam",
  "Roof Rail",
  "A Pillar",
  "Door Ring",
  "Tunnel Reinforcement",
  "Seat Cross Member",
  "Bumper Reinforcement",
];

// Detailed product portfolio — real ALF chassis component photos
export const productPortfolio: ProductCategory[] = [
  { id: "cradle",         tag: "Cradle",          title: "Cradle",          description: "Engine & Rear cradle for SUV, MPV and crossover platforms.",  image: "/images/alf/wp70589eda.png" },
  { id: "k-frame",        tag: "K Frame",         title: "K Frame",         description: "Sub-frame engineered for strength and packaging efficiency.",  image: "/images/alf/wpb7a81242.png" },
  { id: "rtb",            tag: "RTB",             title: "Rear Twist Beam", description: "Rear twist beam axle for compact and small platforms.",        image: "/images/alf/wpcaec7999.png" },
  { id: "uca",            tag: "UCA",             title: "Upper Control Arm", description: "Upper control arm for independent suspension assemblies.",   image: "/images/alf/wp4b5c5669.png" },
  { id: "ccb",            tag: "CCB",             title: "Cross Car Beam",  description: "Structural cross car beam for occupant safety and packaging.", image: "/images/alf/wpe7c635c2.png" },
  { id: "lca",            tag: "LCA",             title: "Lower Control Arm", description: "Lower control arm for precise wheel control and handling.",  image: "/images/alf/wp8b376371.png" },
  { id: "hot-stamped",    tag: "Hot Stamped",     title: "PHS Hot Stamped Parts", description: "B Pillar, A Pillar, Side Impact Beam and Roof Rail family.", image: "/images/alf/wp73dfb11e.png" },
  { id: "loadbody",       tag: "Load Body",       title: "Heavy-Duty Load Body", description: "Optimised payload-to-weight ratio for SCV applications.",     image: "/images/alf/wpa29a1b6b.png" },
];
