import LandingClient from "@/components/landing-client";
import {
  clients,
  faqs,
  highlights,
  marqueeTerms,
  process,
  projects,
  sectors,
  services,
  stats,
} from "@/lib/landing-data";

export default function Landing() {
  return (
    <LandingClient
      services={services}
      stats={stats}
      process={process}
      highlights={highlights}
      sectors={sectors}
      projects={projects}
      clients={clients}
      marqueeTerms={marqueeTerms}
      faqs={faqs}
    />
  );
}
