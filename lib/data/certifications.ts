import type { Certification } from "@/types";

export const certifications: Certification[] = [
  { id: "iatf", name: "IATF 16949", sub: "Quality Mgmt System", badgeLabel: "IATF", badgeColor: "blue" },
  { id: "iso-14001", name: "ISO 14001", sub: "2015 · EMS", badgeLabel: "ISO", badgeColor: "green" },
  { id: "iso-45001", name: "ISO 45001", sub: "2018 · OHSAS", badgeLabel: "ISO", badgeColor: "green" },
  { id: "sap", name: "SAP", sub: "Enterprise System", badgeLabel: "SAP", badgeColor: "red" },
  { id: "crisil", name: "CRISIL SME 1", sub: "Highest Grading", badgeLabel: "CRISIL", badgeColor: "blue" },
  { id: "ecovadis", name: "EcoVadis Bronze", sub: "2021 · Sustainability", badgeLabel: "ECO", badgeColor: "amber" },
];
