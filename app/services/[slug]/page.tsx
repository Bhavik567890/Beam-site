import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Compass, Layers3, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site-shell";
import { services } from "@/lib/landing-data";

const serviceDetails = {
  "project-management": {
    title: "Project Management",
    headline: "Structured BIM delivery leadership for coordinated, on-time project execution.",
    intro:
      "We bring planning discipline, milestone tracking, and proactive coordination to every BIM engagement so teams can move from early concepts to build-ready documentation without losing control of scope or quality.",
    bullets: [
      "Scope planning, milestone tracking, and delivery coordination",
      "Cross-discipline communication and stakeholder alignment",
      "Progress reporting, issue tracking, and clear action ownership",
    ],
    highlights: [
      "Multi-discipline coordination leadership",
      "Defined milestones from design to handover",
      "Client-facing reporting and proactive risk control",
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  },
  "designing-detailing": {
    title: "Designing & Detailing",
    headline: "Precise design and detailing support for fabrication-ready BIM and drawing packages.",
    intro:
      "Our detailing services translate design intent into accurate, practical documentation for design teams, fabricators, and site execution workflows.",
    bullets: [
      "Detailed BIM modeling and drawing production",
      "Fabrication-ready detail development and annotation",
      "Consistency across architecture, structure, and services",
    ],
    highlights: [
      "Accurate detailing for steel and building systems",
      "Clean documentation for review and approval",
      "Design intent preserved through coordinated deliverables",
    ],
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
  },
  "execution-erection": {
    title: "Execution / Erection",
    headline: "Execution-focused support that keeps site coordination practical and dependable.",
    intro:
      "We help teams move from model to site with constructability reviews, sequence support, and coordination thinking shaped around actual erection realities.",
    bullets: [
      "Site coordination support and constructability reviews",
      "Sequence planning and erection-focused model checks",
      "Support for field teams, contractors, and build sequencing",
    ],
    highlights: [
      "Build-aware coordination thinking",
      "Clear communication for field execution",
      "Reduced rework through better sequencing awareness",
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
  },
  "pre-engineered-buildings": {
    title: "Pre-Engineered Buildings",
    headline: "Efficient BIM support for industrial and warehouse building systems.",
    intro:
      "Our pre-engineered building workflows combine smart layouts, detailing discipline, and coordination logic to improve speed and clarity for steel-heavy projects.",
    bullets: [
      "PEB workflow planning and building system coordination",
      "Steel structure compatibility and model clarity",
      "Documentation support for fast decision-making",
    ],
    highlights: [
      "Industrial and warehouse delivery focus",
      "Responsive support for steel-heavy project needs",
      "Clean handover packages for faster execution",
    ],
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1400&q=80",
  },
  "roofing-systems": {
    title: "Roofing Systems",
    headline: "Roofing intelligence that supports performance, coordination, and installation clarity.",
    intro:
      "We support roofing solutions with coordinated models, clear detailing, and documentation that helps teams align design intent with buildable installation logic.",
    bullets: [
      "Roof system coordination and documentation",
      "Constructability support for assemblies and interfaces",
      "Clear drawing packages for installers and stakeholders",
    ],
    highlights: [
      "Detailed roofing interfaces and assemblies",
      "Support for performance-focused installation planning",
      "Better coordination between envelope and structure",
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
  },
  "revit-modeling": {
    title: "Revit Modeling",
    headline: "Reliable Revit BIM models built for coordination, documentation, and downstream delivery.",
    intro:
      "Our Revit models are structured to support schedules, quantities, documentation, and collaborative coordination across project teams.",
    bullets: [
      "Parametric family and model development",
      "Clean project structure for collaboration and documentation",
      "Coordination-ready BIM information for design and delivery",
    ],
    highlights: [
      "Model consistency and clean project organization",
      "Support for both design and construction workflows",
      "Scalable model development for complex projects",
    ],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
  },
  "bim-services": {
    title: "BIM Services",
    headline: "End-to-end BIM support for quality, coordination, and delivery confidence.",
    intro:
      "We provide BIM services that span planning, modeling, coordination, and handover so every project stage has a clear, accurate, and usable information backbone.",
    bullets: [
      "LOD-based model development and quality control",
      "Clash detection, issue tracking, and coordination support",
      "Delivery-ready documentation and model governance",
    ],
    highlights: [
      "Structured BIM delivery from concept to handover",
      "ISO-aligned quality and collaboration approach",
      "Scalable support for multidisciplinary teams",
    ],
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
  },
  "scan-to-bim": {
    title: "Scan to BIM",
    headline: "Transforming real-world conditions into accurate digital models and as-built intelligence.",
    intro:
      "We convert site conditions, scan data, and existing asset information into verified BIM deliverables that help clients understand the built environment with greater confidence.",
    bullets: [
      "Point cloud and survey data processing",
      "As-built and retrofit model development",
      "Validation for design, planning, and documentation use",
    ],
    highlights: [
      "Reliable conversion from field reality to digital assets",
      "Better support for retrofit and renovation work",
      "Model data that is usable for planning and coordination",
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    subservices: [
      {
        title: "Architectural Scan to BIM",
        description:
          "High-fidelity architectural Revit models created from point clouds, preserving geometry, finishes, and spatial relationships for renovation and documentation.",
      },
      {
        title: "Structural Scan to BIM",
        description:
          "Structural element extraction and modeling from scans to produce analysis-ready geometry and fabrication coordination models.",
      },
      {
        title: "MEP Scan to BIM",
        description:
          "MEP systems modeled from as-built conditions for coordination, clash detection, and services planning.",
      },
      {
        title: "As-Built BIM Modeling",
        description:
          "Accurate as-built Revit models that reflect existing conditions for retrofit, FM, and handover purposes.",
      },
      {
        title: "Existing Conditions Modeling",
        description:
          "Detailed modeling of existing site and building conditions to support design decisions and planning.",
      },
      {
        title: "Heritage Building Modeling",
        description:
          "Sensitive modeling approaches for heritage and conservation projects, balancing accuracy and preservation requirements.",
      },
      {
        title: "LOD 200–500 BIM Models",
        description:
          "Deliver models at the LOD requested — from conceptual LOD 200 through construction-ready LOD 500 depending on scope.",
      },
      {
        title: "Point Cloud Registration Support",
        description:
          "Point cloud registration and processing to ensure clean, aligned data before model extraction and QA.",
      },
    ],
  },
  "architectural-scan-to-bim": {
    title: "Architectural Scan to BIM",
    headline: "High-fidelity architectural models from point clouds and laser scans.",
    intro:
      "We create verified architectural Revit models from scan data, preserving geometry, finishes, and spatial relationships so teams can make confident design, renovation, and handover decisions.",
    bullets: [
      "Point cloud processing and noise removal",
      "Architectural element extraction and modelling",
      "Verified as-built Revit models with levels, finishes, and openings",
    ],
    highlights: [
      "Accuracy-focused modeling for renovation and restoration",
      "Delivery-ready Revit models with intelligent families",
      "Clear documentation and QA checks for downstream use",
    ],
    image: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1400&q=80",
    subservices: [
      {
        title: "Scan Processing & Cleanup",
        description: "Point cloud cleanup, noise reduction, and alignment to create a reliable dataset for modeling.",
      },
      {
        title: "Architectural Element Modeling",
        description: "Extraction and modeling of walls, floors, openings, and finishes into intelligent Revit geometry.",
      },
      {
        title: "QA & Validation",
        description: "Tolerance checks and model-to-scan validation to ensure the model meets accuracy requirements.",
      },
    ],
  },
} as const;

type ServiceSlug = keyof typeof serviceDetails;

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <SiteShell services={services} activeNav="services">
      <ServiceDetailContent params={params} />
    </SiteShell>
  );
}

async function ServiceDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // find base service from central data
  const baseService = services.find((s) => s.slug === slug);

  // generate a default detail entry from service list if explicit details are not present
  const generated = baseService
    ? {
        title: baseService.title,
        headline: baseService.title,
        intro: baseService.description,
        bullets: (baseService.subservices || []).slice(0, 3).map((b) => (typeof b === "string" ? b : b.title)),
        highlights: (baseService.subservices || []).slice(0, 3).map((b) => (typeof b === "string" ? b : b.title)),
        image: baseService.image,
        subservices: (baseService.subservices || []).map((s) => (typeof s === "string" ? { title: s } : s)),
      }
    : null;

  const manual = (serviceDetails as any)[slug as string] as any | undefined;
  const entry = manual ? { ...generated, ...manual } : generated;

  if (!entry) {
    notFound();
  }

  return (
    <main>
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-linear-to-br from-teal-50 via-white to-white opacity-90" />
        <div className="relative mx-auto w-full max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">Service</p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                {entry.headline}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">{entry.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95">
                  Discuss this service
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  View all services
                </Link>
              </div>
            </div>

            <div className="order-first -mb-6 lg:order-last lg:mb-0">
              <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow">
                <Image src={entry.image} alt={entry.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-display text-2xl font-semibold text-slate-900">What this service includes</h2>
                <div className="mt-6 grid gap-4">
                  {entry.bullets && entry.bullets.map((item: string) => (
                    <div key={item} className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-sm">
                      <CheckCircle2 className="mt-1 size-5 text-teal-600" />
                      <p className="text-sm leading-7 text-slate-700">{item}</p>
                    </div>
                  ))}

                  {entry.subservices && entry.subservices.length > 0 ? (
                    <div className="mt-4">
                      <h3 className="font-display text-lg font-medium">Sub-services</h3>
                      <div className="mt-3 grid gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {entry.subservices.map((s: any, i: number) => (
                          <div key={`${s.title}-${i}`} className="rounded-lg border border-slate-100 bg-white p-4">
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium text-slate-900">{s.title}</div>
                            </div>
                            {s.description ? <p className="mt-2 text-sm text-slate-600">{s.description}</p> : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white">
              <h3 className="sr-only">Why it matters</h3>
              <div className="grid gap-3">
                {entry.highlights && entry.highlights.slice(0,3).map((h: string) => (
                  <div key={h} className="flex items-start gap-3 rounded-md border border-white/6 bg-white/5 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600/10 text-teal-300">
                      <CheckCircle2 className="size-5" />
                    </div>
                    <div className="text-sm leading-6 text-slate-200">{h}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <Compass className="size-5 text-teal-300" />
                <div>
                  <div className="text-sm font-semibold">Why it matters</div>
                  <div className="mt-3 text-sm leading-7 text-slate-300">
                    {entry.highlights && entry.highlights.length > 0 ? (
                      <ul className="list-inside list-disc">
                        {entry.highlights.map((h: string) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Accurate, coordinated models and documentation that reduce risk and improve delivery.</p>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
