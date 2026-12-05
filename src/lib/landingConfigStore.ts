import fs from "fs";
import path from "path";
import { DEFAULT_LANDING_CONFIG, LandingConfig } from "./landingConfig";
import { getSupabaseAdmin } from "./supabaseServer";

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "landing-config.json");

function ensureConfigFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CONFIG_FILE)) {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(DEFAULT_LANDING_CONFIG, null, 2), "utf-8");
  }
}

function mergeLandingConfig(parsed: Partial<LandingConfig> | null | undefined): LandingConfig {
  return {
    ...DEFAULT_LANDING_CONFIG,
    ...(parsed || {}),
    theme: { ...DEFAULT_LANDING_CONFIG.theme, ...(parsed?.theme || {}) },
    header: { ...DEFAULT_LANDING_CONFIG.header, ...(parsed?.header || {}) },
    footer: { ...DEFAULT_LANDING_CONFIG.footer, ...(parsed?.footer || {}) },
    sections:
      Array.isArray(parsed?.sections) && parsed.sections.length > 0
        ? parsed.sections
        : DEFAULT_LANDING_CONFIG.sections,
  };
}

function readLocalLandingConfig(): LandingConfig {
  try {
    if (!fs.existsSync(CONFIG_FILE)) return DEFAULT_LANDING_CONFIG;
    const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LandingConfig>;
    return mergeLandingConfig(parsed);
  } catch {
    return DEFAULT_LANDING_CONFIG;
  }
}

export async function getLandingConfig(): Promise<LandingConfig> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("landing_configs")
        .select("config")
        .eq("id", "default")
        .maybeSingle();

      if (error) {
        console.error("Supabase getLandingConfig error, falling back to local config:", error.message);
        return readLocalLandingConfig();
      }
      if (data?.config) {
        return mergeLandingConfig(data.config as Partial<LandingConfig>);
      }
      return readLocalLandingConfig();
    } catch (err) {
      console.error("Supabase getLandingConfig unexpected error:", err);
      return readLocalLandingConfig();
    }
  }

  ensureConfigFile();
  return readLocalLandingConfig();
}

export async function saveLandingConfig(next: LandingConfig): Promise<LandingConfig> {
  const payload: LandingConfig = {
    ...DEFAULT_LANDING_CONFIG,
    ...next,
    version: (next.version || 1) + 1,
    updatedAt: new Date().toISOString(),
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("landing_configs")
      .upsert(
        {
          id: "default",
          version: payload.version,
          config: payload,
          updated_at: payload.updatedAt,
        },
        { onConflict: "id" }
      )
      .select("config")
      .single();

    if (error) {
      throw new Error(`Supabase saveLandingConfig failed: ${error.message}`);
    }
    return mergeLandingConfig(data?.config as Partial<LandingConfig>);
  }

  ensureConfigFile();
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(payload, null, 2), "utf-8");
  return payload;
}

export async function resetLandingConfig(): Promise<LandingConfig> {
  const resetPayload: LandingConfig = {
    ...DEFAULT_LANDING_CONFIG,
    updatedAt: new Date().toISOString(),
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("landing_configs")
      .upsert(
        {
          id: "default",
          version: resetPayload.version,
          config: resetPayload,
          updated_at: resetPayload.updatedAt,
        },
        { onConflict: "id" }
      )
      .select("config")
      .single();

    if (error) {
      throw new Error(`Supabase resetLandingConfig failed: ${error.message}`);
    }
    return mergeLandingConfig(data?.config as Partial<LandingConfig>);
  }

  ensureConfigFile();
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(resetPayload, null, 2), "utf-8");
  return resetPayload;
}
