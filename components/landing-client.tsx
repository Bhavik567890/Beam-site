"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  ProcessItem,
  ServiceItem,
  StatItem,
} from "@/lib/landing-data";

type LandingClientProps = {
  services: ServiceItem[];
  stats: StatItem[];
  process: ProcessItem[];
  highlights: string[];
};

export default function LandingClient({
  services,
  stats,
  process,
  highlights,
}: LandingClientProps) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const enableMotion = mounted && !reduceMotion;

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
    <div key={enableMotion ? "motion" : "static"} className="bg-white text-slate-950">
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,23,42,0.06),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(148,163,184,0.18),transparent_40%)]"
        />
        <header className="relative z-10">
          <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <Image
                  src="/logo.svg"
                  alt="Digital Twin Studios logo"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Digital Twin Studios
                </p>
                <p className="text-sm text-slate-700">
                  BIM, CAD, and digital twin delivery
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <Link href="#services" className="transition hover:text-slate-900">
                Services
              </Link>
              <Link href="#process" className="transition hover:text-slate-900">
                Process
              </Link>
              <Link href="#contact" className="transition hover:text-slate-900">
                Contact
              </Link>
              <Link
                href="#contact"
                className={cn(
                  buttonVariants(),
                  "bg-slate-950 text-white hover:bg-black"
                )}
              >
                Book a Discovery Call
              </Link>
            </div>
          </nav>
        </header>

        <main>
          <section className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-6 pb-24 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial={enableMotion ? "hidden" : false}
              animate={enableMotion ? "show" : undefined}
              variants={stagger}
              className="space-y-6"
            >
              <motion.div variants={fade} custom={0}>
                <Badge className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1 text-xs uppercase tracking-[0.3em] text-slate-500">
                  Construction BIM Studio
                </Badge>
              </motion.div>
              <motion.h1
                variants={fade}
                custom={0.05}
                className="font-display text-4xl leading-tight text-slate-950 sm:text-5xl lg:text-6xl"
              >
                Minimal, accurate, and build-ready digital twins for
                construction.
              </motion.h1>
              <motion.p
                variants={fade}
                custom={0.1}
                className="max-w-xl text-lg text-slate-600"
              >
                Digital Twin Studios turns field reality into dependable BIM and
                CAD deliverables that keep beams, MEP, and architectural teams in
                sync.
              </motion.p>
              <motion.div
                variants={fade}
                custom={0.15}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  href="#services"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-slate-950 text-white"
                  )}
                >
                  View Services
                </Link>
                <Link
                  href="#contact"
                  className={buttonVariants({ size: "lg", variant: "outline" })}
                >
                  Get a Quote
                </Link>
              </motion.div>
              <motion.div
                variants={fade}
                custom={0.2}
                className="grid gap-6 sm:grid-cols-3"
              >
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-4"
                  >
                    <p className="text-2xl font-semibold text-slate-950">
                      {stat.value}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={enableMotion ? { opacity: 0, y: 20 } : false}
              animate={enableMotion ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                animate={enableMotion ? { y: [0, -8, 0] } : undefined}
                transition={
                  enableMotion
                    ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
                className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl shadow-slate-200/50"
              >
                <Image
                  src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80"
                  alt="Construction coordination model"
                  width={1400}
                  height={900}
                  className="h-[420px] w-full object-cover"
                  priority
                />
              </motion.div>
              <motion.div
                initial={enableMotion ? { opacity: 0, x: 40 } : false}
                animate={enableMotion ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute -bottom-8 right-6 w-[80%] rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-600 shadow-xl backdrop-blur"
              >
                Real-time beam, MEP, and structural coordination with clear QA
                handovers.
              </motion.div>
            </motion.div>
          </section>

          <section className="border-y border-slate-100 bg-slate-50 py-10">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>Hospitality</span>
              <span>Commercial</span>
              <span>Industrial</span>
              <span>Residential</span>
              <span>Healthcare</span>
            </div>
          </section>

          <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20">
            <motion.div
              initial={enableMotion ? "hidden" : false}
              whileInView={enableMotion ? "show" : undefined}
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div variants={fade} custom={0} className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Services
                </p>
                <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
                  Focused services for high-stakes construction delivery.
                </h2>
                <p className="max-w-2xl text-slate-600">
                  Minimal noise, maximum clarity. We keep models clean and
                  coordination dependable.
                </p>
              </motion.div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {services.map((service) => (
                  <motion.div key={service.title} variants={fade} custom={0.05}>
                    <Card className="overflow-hidden border-slate-200 bg-white">
                      <div className="relative h-56">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/10" />
                      </div>
                      <div className="space-y-2 p-6">
                        <h3 className="text-xl font-semibold text-slate-950">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600">
                          {service.description}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <section className="bg-white py-20">
            <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Why Digital Twin Studios
                </p>
                <h2 className="mt-4 font-display text-3xl text-slate-950 sm:text-4xl">
                  Beam-first coordination with a minimal, accurate workflow.
                </h2>
                <p className="mt-4 text-slate-600">
                  We focus on beam-driven coordination and clean modeling so
                  teams can fabricate with confidence.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <motion.div
                  initial={enableMotion ? { opacity: 0, scale: 0.96 } : false}
                  whileInView={enableMotion ? { opacity: 1, scale: 1 } : undefined}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100 shadow-xl"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=80"
                    alt="BIM planning"
                    width={1200}
                    height={900}
                    className="h-[360px] w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          <section id="process" className="mx-auto w-full max-w-6xl px-6 py-20">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Process
                </p>
                <h2 className="mt-4 font-display text-3xl text-slate-950 sm:text-4xl">
                  Transparent steps with measurable outcomes.
                </h2>
                <p className="mt-4 text-slate-600">
                  Weekly model reviews, clash reports, and documented handover.
                </p>
              </div>
              <div className="space-y-4">
                {process.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border-t border-slate-100 bg-slate-50 py-20">
            <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2 className="font-display text-3xl text-slate-950 sm:text-4xl">
                  Digital twin outputs stakeholders can trust.
                </h2>
                <p className="mt-4 text-slate-600">
                  Federated models, clash dashboards, and shop drawing packages
                  delivered on schedule.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-600">
                    Weekly coordination dashboards
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-600">
                    LOD 350+ structural packages
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-600">
                    As-built models for handover
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="bg-white py-20">
            <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Contact
                </p>
                <h2 className="mt-4 font-display text-3xl text-slate-950 sm:text-4xl">
                  Ready to model smarter?
                </h2>
                <p className="mt-4 text-slate-600">
                  Share your project details and we will suggest the right BIM
                  strategy for beams, MEP, and coordination.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="mailto:hello@digitaltwinstudios.com"
                    className={cn(
                      buttonVariants(),
                      "bg-slate-950 text-white"
                    )}
                  >
                    hello@digitaltwinstudios.com
                  </Link>
                  <Link
                    href="tel:+10000000000"
                    className={buttonVariants({ variant: "outline" })}
                  >
                    +1 (000) 000-0000
                  </Link>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Follow
                </p>
                <div className="mt-4 flex flex-col gap-4 text-sm">
                  <Link
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300"
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                    <span className="text-slate-400">/digitaltwinstudios</span>
                  </Link>
                  <Link
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300"
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                    <span className="text-slate-400">/company/dts</span>
                  </Link>
                  <Link
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300"
                    href="https://twitter.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Twitter
                    <span className="text-slate-400">@digitaltwinstudios</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-slate-100 py-10 text-slate-500">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>Digital Twin Studios. All rights reserved.</p>
          <p>Images sourced from Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
