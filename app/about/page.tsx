import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/site-shell";
import { aboutSections, companyInfo, highlights, services, stats, whyBuild } from "@/lib/landing-data";

export default function AboutPage() {
  return (
    <SiteShell services={services} activeNav="about">
      <section className="relative overflow-hidden py-24 sm:py-28">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(circle at top left, rgba(13,148,136,0.16), transparent 40%)" }}
        />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">
              About us
            </p>
            <h1 className="mt-5 font-display text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Trusted BIM consultancy for accurate models, coordinated delivery, and dependable project outcomes.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Digital Twin Studio delivers practical BIM, CAD, detailing, and construction coordination support for architects, engineers, contractors, and developers. Our approach combines technical precision, transparent communication, and a deep understanding of build realities to help teams move with confidence from concept through handover.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5">
                Discuss your project
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/services" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
                Explore services
              </Link>
            </div>
          </div>

          <div className="rounded-[36px] border border-slate-200 bg-white p-4 shadow-[0_32px_90px_rgba(15,23,42,0.12)]">
            <div className="relative h-120 overflow-hidden rounded-[28px]">
              <Image
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80"
                alt="Design and coordination team working on BIM models"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">Who we are</p>
            <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">
              A consultative, quality-led partnership built around collaboration and trust.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We work closely with project teams to develop solutions that improve coordination, reduce risk, strengthen documentation quality, and safeguard delivery milestones. Every engagement is shaped around accuracy, accountability, and a client-first mindset.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                <p className="font-display text-4xl text-slate-900">{stat.value}</p>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">What we do</p>
            <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">
              End-to-end support for modeling, detailing, coordination, and project communication.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {aboutSections.map((section) => (
              <div key={section.title} className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  {section.title === "Who We Are" ? <Compass className="size-5" /> : section.title === "What We Do" ? <Building2 className="size-5" /> : <ShieldCheck className="size-5" />}
                </div>
                <h3 className="mt-6 font-display text-2xl text-slate-900">{section.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{section.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_30px_80px_rgba(2,6,23,0.16)]">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-300">Why clients choose us</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Transparent, collaborative, and tailored to the way your project actually runs.
            </h2>
            <div className="mt-8 space-y-4">
              {whyBuild.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <CheckCircle2 className="mt-0.5 size-5 text-teal-300" />
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">Our approach</p>
            <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">
              Building better project delivery through disciplined BIM workflows.
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-sm leading-7 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
