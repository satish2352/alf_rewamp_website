export const siteConfig = {
  name: "ALF Engineering",
  tagline: "Engineering Pvt Ltd",
  description:
    "ALF Engineering is a leading OE manufacturer of automotive chassis, hydroformed components, hot-stamped parts and suspension assemblies for SUV, MPV, LCV, SCV, Tractor and EV platforms.",
  url: "https://www.alfengineering.com",
  ogImage: "/og-default.jpg",
  registeredOffice: {
    line1: "Gat No. 1411, Village Undri, Post Bhosari,",
    line2: "Taluka Haveli, Pune · 411 026, Maharashtra, India.",
  },
  phone: "+91 2137 670 000",
  rfqContact: {
    name: "Koshy Ninan",
    email: "koshyninan@alfengineering.com",
  },
  careersEmail: "careers@alfengineering.com",
  socials: {
    linkedin: "#",
    youtube: "#",
    facebook: "#",
  },
};

export type NavItem = { label: string; href: string };
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Hydroforming", href: "/hydroforming" },
  { label: "Hot Forming", href: "/hot-forming" },
  { label: "Product Design", href: "/product-design" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact-us" },
];
