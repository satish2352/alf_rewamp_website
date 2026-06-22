import type { Competency } from "@/types";

// 8 manufacturing competencies — preserved from reference content.
export const competencies: Competency[] = [
  {
    id: "press-shop",
    title: "Press Shop",
    description:
      "Hydraulic, mechanical and servo-mechanical presses for productivity, accuracy and lower noise pollution.",
    icon: "Layers",
  },
  {
    id: "laser-cutting",
    title: "3D Laser Cutting",
    description:
      "Best-in-class machines from Trumpf and NTC Komatsu. Over 12 such machines delivering edge quality.",
    icon: "Zap",
  },
  {
    id: "hydroforming",
    title: "Hydroforming",
    description:
      "7 hydroforming presses (1000T–5000T) from Schuler & Electro-Pneumatics, with in-house tool design at Nasik.",
    icon: "CircleDot",
  },
  {
    id: "robotic-welding",
    title: "Robotic Welding",
    description:
      "All assembly lines robotized for maximum productivity and high-quality welds. Continuously expanded over 15 years.",
    icon: "Cpu",
  },
  {
    id: "cnc-bending",
    title: "CNC Bending",
    description:
      "Newer CNC bending machines offering higher productivity and better component accuracies, across all plants.",
    icon: "Spline",
  },
  {
    id: "hot-stamping",
    title: "Hot Stamping",
    description:
      "State-of-the-art PHS plant at Khed City with AP&T, Benteler & ISGEC equipment. CQI-9 compliant.",
    icon: "Flame",
  },
  {
    id: "surface-coating",
    title: "Surface Coating",
    description:
      "Autophoretic painting (a 'green' revolutionary process) alongside CED plants at Sricity, Hosur and Nasik.",
    icon: "Paintbrush",
  },
  {
    id: "tool-shop",
    title: "Tool Shop (Nashik)",
    description:
      "In-house tooling competence for design and manufacture, benefiting customers with shorter cycle times and lower costs.",
    icon: "Wrench",
  },
];
