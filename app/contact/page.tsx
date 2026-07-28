import { ArrowRight, Building2, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/contact-form";
import SiteShell from "@/components/site-shell";
import { companyInfo, services } from "@/lib/landing-data";

export default function ContactPage() {
  return (
    <SiteShell services={services} activeNav="contact">
      <section className="relative overflow-hidden py-24 sm:py-28">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(circle at top left, rgba(13,148,136,0.16), transparent 40%)" }}
        />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-700">Contact us</p>
            <h1 className="mt-5 font-display text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Have a project in mind?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Digital Twin Studio is here to support your BIM, CAD, engineering, and project management requirements. Whether you need BIM modeling, coordination, clash detection, shop drawings, Scan to BIM, or Revit services, our team is ready to deliver accurate, efficient, and high-quality solutions. Contact us today to discuss your project requirements and discover how we can help bring your vision to life.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <Building2 className="size-5" />
                </div>
                <p className="mt-4 font-semibold text-slate-900">BIM and engineering support</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">From conceptual modeling to coordinated delivery packages.</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <Phone className="size-5" />
                </div>
                <p className="mt-4 font-semibold text-slate-900">Fast response</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">We respond to project enquiries with clear next steps and practical guidance.</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-teal-300">Contact info</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">Visit us or speak to our team directly.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">We are happy to discuss your project scope, technical requirements, delivery timeline, and BIM support needs.</p>
            <div className="mt-8 space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <MapPin className="mt-0.5 size-5 text-teal-300" />
                <p className="leading-7">{companyInfo.address}</p>
              </div>
              <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <Phone className="size-5 text-teal-300" />
                {companyInfo.phone}
              </a>
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <Mail className="size-5 text-teal-300" />
                {companyInfo.email}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)] ring-1 ring-slate-100">
            <iframe
              title="Digital Twin Studio Location"
              src="https://www.google.com/maps?q=Gondal%20Road%2C%20Rajkot%20India&z=14&output=embed"
              className="h-full min-h-90 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
