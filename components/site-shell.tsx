import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { companyInfo, type ServiceItem } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  services?: ServiceItem[];
  activeNav?: "home" | "about" | "contact" | "services";
};

const navItems = [
  { label: "Home", href: "/", key: "home" },
  { label: "Services", href: "/services", key: "services" },
  { label: "About Us", href: "/about", key: "about" },
  { label: "Contact Us", href: "/contact-us", key: "contact" },
] as const;

export default function SiteShell({
  children,
  services = [],
  activeNav = "home",
}: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f8f4eb_0%,#f2f7f4_100%)] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/company-logo.jpeg"
              alt={`${companyInfo.name} logo`}
              width={44}
              height={44}
              className="rounded-2xl border border-slate-200 bg-white/90 object-cover"
            />
            <div>
              <p className="font-display text-xl tracking-[0.04em] text-slate-900">
                {companyInfo.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.32em] text-slate-500">
                BIM & Construction Coordination
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const isActive = activeNav === item.key;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                    isActive
                      ? "bg-slate-900 text-white shadow-[0_12px_30px_rgba(15,23,42,0.16)]"
                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact-us"
            className="hidden rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(13,148,136,0.22)] transition hover:-translate-y-0.5 hover:bg-teal-800 md:inline-flex"
          >
            Get a quote
          </Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-slate-950 py-16 text-slate-300">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 lg:grid-cols-[1.1fr_0.7fr_0.7fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-teal-400">
              Connect with us
            </p>
            <h3 className="mt-4 font-display text-3xl text-white">
              {companyInfo.name}
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
              {companyInfo.tagline}
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 text-teal-400" />
                <span>{companyInfo.address}</span>
              </div>
              <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-3 transition hover:text-white">
                <Phone className="size-4 text-teal-400" />
                {companyInfo.phone}
              </a>
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 transition hover:text-white">
                <Mail className="size-4 text-teal-400" />
                {companyInfo.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl text-white">Quick links</h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/about" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/contact-us" className="transition hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500/15 text-sm font-semibold text-teal-300">
                PB
              </div>
              <div>
                <p className="font-semibold text-white">Popular services</p>
                <p className="text-sm text-slate-400">BIM, detailing, Revit, Scan to BIM</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {services.slice(0, 4).map((service) => (
                <span key={service.title} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
                  {service.title}
                </span>
              ))}
            </div>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
              Request a consultation
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
