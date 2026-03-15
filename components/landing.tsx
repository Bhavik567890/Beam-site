import LandingClient from "@/components/landing-client";
import { highlights, process, services, stats } from "@/lib/landing-data";

export default function Landing() {
  return (
    <LandingClient
      services={services}
      stats={stats}
      process={process}
      highlights={highlights}
    />
  );
}
