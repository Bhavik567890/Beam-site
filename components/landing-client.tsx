"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  ChevronRight,
  CircleHelp,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import SiteShell from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  FaqItem,
  ProcessItem,
  ProjectItem,
  ServiceItem,
  StatItem,
} from "@/lib/landing-data";

type LandingClientProps = {
  services: ServiceItem[];
  stats: StatItem[];
  process: ProcessItem[];
  highlights: string[];
  sectors: string[];
  projects: ProjectItem[];
  clients: string[];
  marqueeTerms: string[];
  faqs: FaqItem[];
};

export default function LandingClient({
  services,
  stats,
  process,
  highlights,
  sectors,
  projects,
  clients,
  marqueeTerms,
  faqs,
}: LandingClientProps) {
  const reduceMotion = useReducedMotion();
  const enableMotion = !reduceMotion;

  const fade: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: custom },
    }),
  };

  const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };

  return (
    <SiteShell services={services} activeNav="home">
      <main>
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-x-0 top-0 h-[72%]"
            style={{ backgroundImage: "radial-gradient(circle at top left, rgba(13,148,136,0.16), transparent 60%)" }}
          />
          <div className="relative mx-auto grid min-h-190 w-full max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8">
            <motion.div
              initial={enableMotion ? "hidden" : false}
              animate={enableMotion ? "show" : undefined}
              variants={stagger}
              className="z-10"
            >
              <motion.p
                variants={fade}
                className="mb-5 inline-flex rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700 shadow-sm"
              >
                Trusted BIM Delivery Studio
              </motion.p>
              <motion.h1
                variants={fade}
                custom={0.05}
                className="font-display text-5xl leading-[0.97] tracking-normal sm:text-6xl lg:text-7xl"
              >
                Precision BIM Solutions for Smarter Construction & Faster
                Project Delivery
              </motion.h1>
              <motion.p
                variants={fade}
                custom={0.1}
                className="mt-6 max-w-2xl text-lg leading-8 text-slate-600"
              >
                Digital Twin Studio helps architects, engineers, and
                contractors deliver coordinated, clash-free building models
                faster, covering Revit BIM modeling, Scan to BIM, structural
                detailing, MEP coordination, and CAD documentation.
              </motion.p>
              <motion.div variants={fade} custom={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact-us"
                  className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-slate-900 px-6 text-white shadow-[0_16px_35px_rgba(15,23,42,0.2)] hover:bg-slate-800")}
                >
                  Contact Us
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="#services"
                  className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full border-slate-300 bg-white/80 px-6 shadow-sm")}
                >
                  Explore Services
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={enableMotion ? { opacity: 0, scale: 0.96 } : false}
              animate={enableMotion ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative min-h-125"
            >
              <div className="absolute right-0 top-0 h-115 w-full overflow-hidden rounded-[34px] bg-slate-900 shadow-[0_30px_80px_rgba(15,23,42,0.16)] lg:w-[92%]">
                <Image
                  src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1500&q=80"
                  alt="BIM coordination workspace"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/70">
                    Live Coordination
                  </p>
                  <p className="mt-2 font-display text-3xl">
                    Clash-free handover packages
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 grid w-[82%] gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.1)] sm:grid-cols-3">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="bg-white p-5">
                    <p className="font-display text-3xl">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#68705f]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-white/80 py-12 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
          <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
            <div className="mb-7 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl text-slate-900">Trusted by Industry Teams</h2>
              <Link href="#projects" className="hidden text-sm font-semibold text-slate-600 hover:text-slate-900 sm:inline-flex">
                View More
                <ChevronRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {clients.map((client) => (
                <div key={client} className="flex h-24 items-center justify-center bg-slate-50 px-5 text-center font-display text-2xl text-slate-600">
                  {client}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="bg-transparent py-20">
          <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="Our BIM Services"
              title="Precision-driven 3D modeling and design solutions tailored for construction delivery."
              text="Every service is structured to reduce rework, clarify decisions, and move teams from raw information to build-ready documentation."
            />
            <motion.div
              initial={enableMotion ? "hidden" : false}
              whileInView={enableMotion ? "show" : undefined}
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="mt-10 grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            >
              {services.map((service, index) => (
                <motion.div key={service.title} variants={fade}>
                  <Card className="group h-full rounded-[28px] border-0 bg-white p-0 shadow-[0_20px_55px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
                    <div className="relative h-48 overflow-hidden rounded-t-2xl">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-teal-600 px-3 py-1 text-xs font-bold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-2xl leading-tight">
                        {service.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                        {service.description}
                      </p>
                      <Link href={`/services/${service.slug ?? ""}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                        View Details
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="overflow-hidden bg-slate-900 py-6 text-white shadow-[0_18px_55px_rgba(2,6,23,0.18)]">
          <motion.div
            aria-hidden="true"
            animate={enableMotion ? { x: ["0%", "-50%"] } : undefined}
            transition={enableMotion ? { duration: 26, repeat: Infinity, ease: "linear" } : undefined}
            className="flex w-max gap-8 whitespace-nowrap"
          >
            {[...marqueeTerms, ...marqueeTerms, ...marqueeTerms].map((term, index) => (
              <span key={`${term}-${index}`} className="inline-flex items-center gap-8 font-display text-3xl uppercase text-white">
                {term}
                <Sparkles className="size-6 text-teal-300" />
              </span>
            ))}
          </motion.div>
        </section>

        <section id="about" className="bg-white/90 py-20 shadow-[0_18px_55px_rgba(15,23,42,0.04)]">
          <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-teal-700">
                  Measuring Our Success Through Your Growth
                </p>
                <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                  Business growth powered by accurate models and faster
                  coordination cycles.
                </h2>
                <p className="mt-5 text-slate-600">
                  Digital Twin Studio focuses on outcomes that matter: fewer
                  unresolved clashes, cleaner handovers, faster model reviews,
                  and dependable documentation for teams under construction
                  pressure.
                </p>
                <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
                  {stats.map((stat) => (
                    <div key={stat.label} className="bg-slate-50 p-5">
                      <p className="font-display text-4xl text-slate-900">{stat.value}</p>
                      <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative min-h-105 overflow-hidden rounded-[28px]">
                  <Image
                    src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=80"
                    alt="Construction model review"
                    fill
                    sizes="(min-width: 1024px) 26vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-5 pt-10">
                  {highlights.map((item) => (
                    <div key={item} className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
                      <p className="text-sm leading-6 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="bg-transparent py-20">
          <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="How We Work"
              title="Transparent steps with measurable outcomes."
              text="Weekly model reviews, clash reports, issue tracking, and documented handover keep every stakeholder aligned."
            />
            <div className="mt-10 grid gap-5 lg:grid-cols-4">
              {process.map((step, index) => (
                <article key={step.title} className="rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
                  <p className="font-display text-5xl text-teal-600">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-8 font-display text-2xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#667064]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/90 py-20 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
            <SectionHeading
              eyebrow="Project Types"
              title="Built for construction environments where coordination cannot slip."
              text="Our BIM and digital twin workflows support new construction, retrofits, and asset handover across demanding sectors."
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sectors.map((sector) => (
                <div key={sector} className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
                  <Building2 className="size-4 text-teal-700" />
                  <span className="text-sm font-medium text-slate-700">{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="bg-transparent py-20">
          <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
            <SectionHeading
              eyebrow="Case Studies"
              title="Digital twin outputs stakeholders can trust."
              text="Federated models, clash dashboards, shop drawing packages, and as-built BIM workflows delivered with clean documentation."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <article key={project.title} className="group overflow-hidden rounded-[28px] bg-white shadow-[0_20px_55px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
                  <div className="relative h-64">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700">
                      {project.meta}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                    <Link href="/contact-us" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                      View
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white/90 py-20 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#818879]">
                General Questions
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Answers before we start modeling.
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group rounded-[24px] border border-slate-200 bg-slate-50 p-5 shadow-sm" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
                    <span>{faq.question}</span>
                    <CircleHelp className="size-5 shrink-0 text-teal-700" />
                  </summary>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        
      </main>

    </SiteShell>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.26em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
    </div>
  );
}
