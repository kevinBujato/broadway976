import LandingClient from "@/components/LandingClient";
import { getLandingConfig } from "@/lib/landingConfigStore";

export const dynamic = "force-dynamic";

export default function Home() {
  const initialConfig = getLandingConfig();
  return <LandingClient initialConfig={initialConfig} />;
}
