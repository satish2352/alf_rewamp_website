export type Plant = {
  id: string;
  name: string;
  shortName?: string;
  state: string;
  region: "North" | "South" | "West" | "Central" | "East";
  city: string;
  address?: string;
  phone?: string;
  fax?: string;
  capability: string;
  image: string;
  mapPosition: { left: string; top: string }; // CSS % strings for India map pin placement
};

export type Award = {
  id: string;
  customer: string;
  year: string; // e.g. "F18"
  title: string;
  image: string;
};

export type OEM = {
  id: string;
  name: string;
  logo: string;
};

export type Certification = {
  id: string;
  name: string;
  sub?: string;
  badgeLabel: string;
  badgeColor: "blue" | "green" | "amber" | "red";
};

export type Value = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export type ProductCategory = {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
};

export type Competency = {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name as string
};
