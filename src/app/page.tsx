import LandingClient from "@/components/LandingClient";
import { getLandingConfig } from "@/lib/landingConfigStore";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialConfig = await getLandingConfig();
  return <LandingClient initialConfig={initialConfig} />;
}
