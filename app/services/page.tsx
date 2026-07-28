import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import SiteShell from "@/components/site-shell";
import { services } from "@/lib/landing-data";

export default function ServicesPage() {
  return (
    <SiteShell services={services} activeNav="services">
      <section className="py-24 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">Services</p>
            <h1 className="mt-5 font-display text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Specialized BIM and detailing support for projects that need precision and speed.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              From planning and modeling through coordination and handover, our services are structured to keep teams aligned and projects moving.
            </p>
          </div>

          <div className="mt-12 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
                <div className="relative h-56">
                  <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(min-width: 1024px) 48vw, 100vw" />
                </div>
                <div className="p-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
                    <Sparkles className="size-3.5" />
                    BIM capability
                  </div>
                  <h2 className="mt-5 font-display text-2xl text-slate-900">{service.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                  <Link href={`/services/${service.slug ?? ""}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    Explore this service
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
