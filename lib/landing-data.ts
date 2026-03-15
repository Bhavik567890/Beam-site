export type ServiceItem = {
  title: string;
  description: string;
  image: string;
};

export type StatItem = {
  label: string;
  value: string;
};

export type ProcessItem = {
  title: string;
  description: string;
};

export const services: ServiceItem[] = [
  {
    title: "Clash Coordination",
    description:
      "Detect and resolve MEP and structural conflicts early to cut rework and delays.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Shop Drawings",
    description:
      "Fabrication-ready drawings for steel, MEP, and architectural packages.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "MEP BIM Services",
    description:
      "Accurate systems modeling with constructability reviews and QA checks.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "CAD Services",
    description:
      "2D/3D CAD cleanup, conversion, and detailing aligned with project standards.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Point Cloud Modeling",
    description:
      "Scan data to precise as-built models for renovation and retrofits.",
    image:
      "https://images.unsplash.com/photo-1507209696998-3c532be9b2b5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Revit Modeling",
    description:
      "Parametric models optimized for coordination, schedules, and quantities.",
    image:
      "https://images.unsplash.com/photo-1496564203457-11bb12075d90?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "BIM Services",
    description:
      "End-to-end BIM delivery: LOD planning, QA/QC, and model governance.",
    image:
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Scan to BIM",
    description:
      "Bridge field reality to digital twins with clean, validated deliverables.",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80",
  },
];

export const stats: StatItem[] = [
  { label: "Avg. clash reduction", value: "38%" },
  { label: "Faster coordination cycles", value: "2.4x" },
  { label: "Disciplines modeled", value: "12+" },
];

export const process: ProcessItem[] = [
  {
    title: "Discovery & Scope",
    description:
      "We align on deliverables, LOD targets, and coordination milestones.",
  },
  {
    title: "Model Build",
    description:
      "Our team constructs accurate BIM and CAD models with QA checks.",
  },
  {
    title: "Coordination",
    description:
      "Clash detection, issue tracking, and resolution workshops.",
  },
  {
    title: "Handover",
    description:
      "Clean, documented models delivered with schedules and reports.",
  },
];

export const highlights: string[] = [
  "Structural beam detailing with fabrication-ready drawings",
  "MEP routing that respects structural clearances",
  "Field-verified digital twins for asset lifecycle planning",
  "Fast-turnaround shop drawings and CAD conversions",
];
