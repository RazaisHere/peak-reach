import type { CaseStudy } from "@/types/landing";

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: "SaaS · B2B",
    title: "Kaia — from $2M to $18M ARR in 14 months",
    metrics: [
      { k: "Traffic", v: "+412%" },
      { k: "Leads", v: "+264%" },
      { k: "ROI", v: "9.2×" },
    ],
    hues: ["#131B3D", "#0a3d24"],
    glow: "#B6FFA1",
  },
  {
    tag: "DTC · Retail",
    title: "Northwind — scaled paid social 6× without CAC drift",
    metrics: [
      { k: "Traffic", v: "+188%" },
      { k: "Leads", v: "+312%" },
      { k: "ROI", v: "6.8×" },
    ],
    hues: ["#131B3D", "#3d1e0a"],
    glow: "#FF5C00",
  },
  {
    tag: "Fintech",
    title: "Vertex — rebuilt the funnel, tripled qualified pipeline",
    metrics: [
      { k: "Traffic", v: "+96%" },
      { k: "Leads", v: "+218%" },
      { k: "ROI", v: "7.4×" },
    ],
    hues: ["#131B3D", "#1b2a5e"],
    glow: "#FEFFA7",
  },
];
