export type Subservice = {
  title: string;
  description?: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  image: string;
  slug?: string;
  subservices?: Array<string | Subservice>;
};

export type StatItem = {
  label: string;
  value: string;
};

export type ProcessItem = {
  title: string;
  description: string;
};

export type ProjectItem = {
  title: string;
  meta: string;
  description: string;
  image: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const companyInfo = {
  name: "Digital Twin Studio",
  tagline: "Digital twin, BIM, and construction coordination studio.",
  address: "Gondal Road, Rajkot",
  phone: "8347079297",
//   email: "digitaltwinstudiosbiminfo@gmail.com",
email:"bhavikvasani7777@gmail.com",
  secondaryEmail: "digitaltwinstudiosbiminfo@gmail.com",
};

export const services: ServiceItem[] = [
  { title: "Scan to BIM Services", description: "Convert point clouds and survey data into validated BIM models for architecture, structure, and MEP.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80", slug: "scan-to-bim", subservices: [
    { title: "Architectural Scan to BIM", description: "High-fidelity architectural models extracted from point clouds for renovation and design." },
    { title: "Structural Scan to BIM", description: "Structural element extraction and modeling for analysis-ready geometry." },
    { title: "MEP Scan to BIM", description: "MEP systems modeled from scans for coordination and services planning." },
    { title: "As-Built BIM Modeling", description: "Accurate as-built models reflecting existing conditions for FM and retrofit." },
    { title: "Existing Conditions Modeling", description: "Detailed modeling of existing site and building conditions for planning." },
    { title: "Heritage Building Modeling", description: "Conservation-aware modeling approaches for heritage projects." },
    { title: "LOD 200–500 BIM Models", description: "Deliver models at the required LOD from schematic to construction-ready." },
    { title: "Point Cloud Registration Support", description: "Registration and processing of point cloud data to ensure accuracy before modeling." },
  ] },
  { title: "Scan to CAD Services", description: "Produce accurate 2D CAD deliverables from scans and existing documentation.", image: "https://images.unsplash.com/photo-1507209696998-3c532be9b2b5?auto=format&fit=crop&w=1200&q=80", slug: "scan-to-cad", subservices: [
    { title: "2D Floor Plans", description: "Accurate floor plans generated from surveys and scans for documentation." },
    { title: "Elevations & Sections", description: "Drafted elevations and sections suitable for design and permit submissions." },
    { title: "Site Plans", description: "Site and context plans prepared from measured data for coordination." },
    { title: "Reflected Ceiling Plans", description: "Ceiling layouts extracted and drafted for services and lighting coordination." },
    { title: "As-Built CAD Drawings", description: "Clean 2D CAD deliverables representing existing conditions for contractors." },
    { title: "CAD Documentation", description: "Organized CAD documentation ready for handover and construction." },
    { title: "Existing Conditions Drawings", description: "Drawings that accurately represent what's on site for planning and design." },
    { title: "Point Cloud to DWG Conversion", description: "Convert point clouds into usable DWG geometry for 2D workflows." },
  ] },
  { title: "CAD to BIM Services", description: "Convert CAD deliverables into coordinated Revit BIM models ready for coordination and documentation.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80", slug: "cad-to-bim", subservices: [
    { title: "AutoCAD to Revit Conversion", description: "Transform CAD drawings into structured Revit projects." },
    { title: "2D to 3D BIM Modeling", description: "Convert 2D plans into 3D model geometry for coordination." },
    { title: "Architectural BIM Conversion", description: "Architectural elements modeled and organized in Revit." },
    { title: "Structural BIM Conversion", description: "Structural members modeled for analysis and fabrication workflows." },
    { title: "MEP BIM Conversion", description: "MEP systems reconstructed in Revit for routing and clash checks." },
    { title: "Revit Family Creation", description: "Parametric family creation to match manufacturer and project needs." },
    { title: "LOD Development", description: "Progressive LOD definition to meet client and contractor requirements." },
    { title: "BIM Documentation", description: "Sheets, schedules, and exports prepared from the model." },
  ] },
  { title: "PDF to BIM Services", description: "Recreate BIM models and documentation from PDFs and legacy drawings.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80", slug: "pdf-to-bim", subservices: [
    { title: "PDF to Revit Conversion", description: "Reconstruct models from PDF drawings with careful QA." },
    { title: "PDF to BIM Modeling", description: "Recreate BIM geometry from legacy PDFs for modernization." },
    { title: "Architectural Conversion", description: "Architectural elements re-created from scanned or PDF sources." },
    { title: "Structural Conversion", description: "Structural geometry interpreted and modeled from legacy media." },
    { title: "MEP Conversion", description: "MEP systems reconstructed for coordination from PDFs." },
    { title: "BIM Family Creation", description: "Create families required during conversion for accurate components." },
    { title: "Construction Documentation", description: "Produce documents suitable for construction from reconstructed models." },
    { title: "Revit Model Development", description: "Develop models to project standards with QA checks." },
  ] },
  { title: "Clash Detection & BIM Coordination", description: "Identify and resolve model clashes with coordinated workflows and reporting.", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80", slug: "clash-detection-coordination", subservices: [
    { title: "Clash Detection", description: "Automated clash checks with prioritized reporting for resolution." },
    { title: "Clash Resolution", description: "Actionable coordination and model fixes to remove conflicts." },
    { title: "Interference Checking", description: "Detect spatial conflicts across disciplines for early mitigation." },
    { title: "Coordination Meetings", description: "Structured coordination sessions with clear outcomes and owners." },
    { title: "Coordination Reports", description: "Reports and issue logs to track progress and decisions." },
    { title: "Navisworks Coordination", description: "Navisworks-based federation and review for complex projects." },
    { title: "BIM Coordination", description: "End-to-end coordination workflows for clean handovers." },
  ] },
  { title: "Shop Drawing Services", description: "Fabrication-ready shop drawings for architectural, structural and MEP systems.", image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80", slug: "shop-drawings", subservices: [
    { title: "Architectural Shop Drawings", description: "Shop drawings tailored for supplier and contractor use." },
    { title: "Structural Shop Drawings", description: "Fabrication-ready structural drawings with clear dimensions." },
    { title: "MEP Shop Drawings", description: "Service drawings prepared for mechanical and electrical works." },
    { title: "HVAC Shop Drawings", description: "HVAC layouts with ducting and equipment annotations." },
    { title: "Plumbing Shop Drawings", description: "Plumbing layouts and fixture coordination for installation." },
    { title: "Electrical Shop Drawings", description: "Conductor runs, panel schedules and coordination documents." },
    { title: "Steel Shop Drawings", description: "Steel fabrication drawings with connection and detail callouts." },
    { title: "Fabrication Drawings", description: "Manufacturer-ready drawings for efficient fabrication." },
  ] },
  { title: "4D & 5D BIM Services", description: "Schedule, cost, and quantity insights linked to model data for planning and procurement.", image: "https://images.unsplash.com/photo-1507209696998-3c532be9b2b5?auto=format&fit=crop&w=1200&q=80", slug: "4d-5d-bim", subservices: [
    { title: "Project Scheduling", description: "Link model data to program schedules for sequencing." },
    { title: "Time Simulation (4D)", description: "Visualize construction sequences against model timelines." },
    { title: "Cost Estimation (5D)", description: "Associate quantities with cost metrics for faster estimates." },
    { title: "Quantity Take-Off", description: "Accurate take-offs directly from model data for procurement." },
    { title: "Cost Analysis", description: "Cost breakdowns and scenario analysis driven by model quantities." },
    { title: "Project Phasing", description: "Model-based phasing to support staged construction approaches." },
  ] },
  { title: "Architectural Planning Services", description: "Concept, space planning and permit drawings to support early design decisions.", image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80", slug: "architectural-planning", subservices: [
    { title: "Concept Planning", description: "Early-stage layout and massing support to test options." },
    { title: "Space Planning", description: "Optimize space usage for functionality and flow." },
    { title: "Floor Plan Design", description: "Detailed floor plans aligned with program requirements." },
    { title: "Building Planning", description: "Holistic building planning for site-specific constraints." },
    { title: "Site Planning", description: "Site layout and context considerations for buildability." },
    { title: "Permit Drawings", description: "Prepare permit-ready documentation to accelerate approvals." },
    { title: "Design Development", description: "Refine concepts into coordinated design packages." },
    { title: "Construction Drawings", description: "Detailed drawings for construction and tendering." },
  ] },
  { title: "3D Visualization Services", description: "Photorealistic renders and walkthroughs for marketing, review and approvals.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80", slug: "3d-visualization", subservices: [
    { title: "Photorealistic Rendering", description: "High-quality still renders for marketing and approvals." },
    { title: "Exterior Rendering", description: "Exterior perspectives to evaluate massing and materials." },
    { title: "Interior Rendering", description: "Interior visuals that communicate finishes and lighting." },
    { title: "Walkthrough Animation", description: "Animated walkthroughs for stakeholder review and engagement." },
    { title: "3D Floor Plans", description: "3D plan views to help visualize spatial arrangements." },
    { title: "Architectural Visualization", description: "Support design and approvals with visual assets." },
  ] },
  { title: "Interior Design Services", description: "Interior layouts, finishes and lighting design for residential and commercial projects.", image: "https://images.unsplash.com/photo-1507209696998-3c532be9b2b5?auto=format&fit=crop&w=1200&q=80", slug: "interior-design", subservices: [
    { title: "Residential Interior Design", description: "Tailored interior layouts and finishes for homes." },
    { title: "Commercial Interior Design", description: "Office and retail interior planning and documentation." },
    { title: "Office Interior Design", description: "Workspace planning, furniture layouts, and fit-out documentation." },
    { title: "Furniture Layout", description: "Optimized furniture plans for circulation and functionality." },
    { title: "Material Selection", description: "Guidance on finishes and materials for durability and aesthetics." },
    { title: "Lighting Design", description: "Lighting strategies for comfort and visual impact." },
    { title: "Ceiling Design", description: "Ceiling layouts and coordination for MEP and finishes." },
    { title: "Interior 3D Rendering", description: "Interior visualizations to support client decisions." },
  ] },
  { title: "Revit Modeling Services", description: "Comprehensive Revit modeling across architecture, structure and MEP at varying LODs.", image: "https://images.unsplash.com/photo-1496564203457-11bb12075d90?auto=format&fit=crop&w=1200&q=80", slug: "revit-modeling", subservices: [
    { title: "Architectural Revit Modeling", description: "Architectural Revit models prepared for coordination and documentation." },
    { title: "Structural Revit Modeling", description: "Structural elements modeled with analysis-ready geometry." },
    { title: "MEP Revit Modeling", description: "MEP systems modeled for routing and clash coordination." },
    { title: "As-Built Revit Modeling", description: "As-built Revit models for renovation and facility management." },
    { title: "LOD 200–500 Modeling", description: "Deliver models at LOD 200 through 500 depending on project scope." },
    { title: "Revit Family Creation", description: "Create parametric Revit families to match manufacturer data." },
    { title: "Revit Documentation", description: "Production of sheets, schedules, and model exports for construction." },
  ] },
];

export const stats: StatItem[] = [
  { label: "Building systems", value: "12+" },
  { label: "Delivery focus", value: "24/7" },
  { label: "Design disciplines", value: "8+" },
  { label: "Client-first process", value: "100%" },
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
  "One-stop BIM, design, detailing, and steel building coordination support",
  "Customized solutions for industrial, warehouse, commercial, and residential work",
  "Model-led walkthroughs and 3D views that build confidence before construction",
  "Clear documentation for faster reviews, approvals, and site execution",
];

export const sectors: string[] = [
  "Hospitality",
  "Commercial",
  "Industrial",
  "Residential",
  "Healthcare",
  "Infrastructure",
  "Renovation",
  "Retrofit",
  "Data Centers",
  "Mixed Use",
  "Manufacturing",
  "Public Works",
];

export const clients: string[] = [
  "Industrial",
  "Warehouses",
  "Residential",
  "Commercial",
  "Steel",
  "Roofing",
  "MEP",
  "Turnkey",
];

export const marqueeTerms: string[] = [
  "BIM",
  "MODELING",
  "ARCHITECTURAL",
  "ENGINEERING",
  "DESIGN",
  "CONSTRUCTION",
  "PROJECTS",
  "INNOVATION",
  "SUSTAINABILITY",
];

export const projects: ProjectItem[] = [
  {
    title: "Industrial Building Coordination",
    meta: "Steel, roofing, and services coordination",
    description:
      "A build-ready package that aligns structural steel, roof systems, ventilation, and site execution needs.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Warehouse Infrastructure",
    meta: "Pre-engineered building workflow",
    description:
      "Cost-conscious planning and documentation for efficient warehouse construction and fast coordination cycles.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Custom Home Detailing",
    meta: "Design and documentation support",
    description:
      "Detailed design support with 3D visuals, drawing packages, and confident pre-construction decisions.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
  },
];

export const aboutSections = [
  {
    title: "Who We Are",
    text:
      "Digital Twin Studio is a design and construction coordination studio focused on practical BIM, steel building, and documentation support. We help clients move from early design intent to dependable drawings, models, and execution-ready information.",
  },
  {
    title: "What We Do",
    text:
      "Our work covers pre-engineered buildings, Z and C purlins, prefabricated steel structures, roofing systems, ventilation products, CAD documentation, Revit modeling, Scan to BIM, and turnkey project support.",
  },
  {
    title: "How We Work",
    text:
      "We combine engineering, detailing, and construction understanding so the model is useful on site, not only attractive on screen. Every package is shaped around accuracy, communication, cost control, and timely delivery.",
  },
];

export const whyBuild = [
  "Reasonable pricing with practical value engineering",
  "Custom builds shaped around site, budget, and user needs",
  "Smart design guided by market and construction knowledge",
  "Experienced architects, engineers, and detailing specialists",
  "Schedule-focused delivery and clear project communication",
  "Hands-on team support from planning through execution",
];

export const faqs: FaqItem[] = [
  {
    question: "Do you offer customized BIM solutions?",
    answer:
      "Yes. We align modeling standards, LOD targets, discipline scope, and delivery formats to each project instead of forcing a one-size workflow.",
  },
  {
    question: "How do you manage project timelines and delivery?",
    answer:
      "We work with clear milestones, weekly coordination reviews, tracked issues, and documented handovers so teams can see progress before delays become expensive.",
  },
  {
    question: "How do you ensure data security and confidentiality?",
    answer:
      "Project files are handled through controlled access, defined delivery channels, and disciplined file naming/version practices based on the client workflow.",
  },
  {
    question: "Can you work from scans, PDFs, CAD files, or existing Revit models?",
    answer:
      "Yes. We support PDF/CAD to BIM, point cloud to BIM, model cleanup, federated coordination, and as-built digital twin workflows.",
  },
];
