import fs from "fs";
import path from "path";
import { DEFAULT_LANDING_CONFIG, LandingConfig } from "./landingConfig";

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

export function getLandingConfig(): LandingConfig {
  ensureConfigFile();
  try {
    const raw = fs.readFileSync(CONFIG_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_LANDING_CONFIG,
      ...parsed,
      theme: { ...DEFAULT_LANDING_CONFIG.theme, ...(parsed?.theme || {}) },
      header: { ...DEFAULT_LANDING_CONFIG.header, ...(parsed?.header || {}) },
      footer: { ...DEFAULT_LANDING_CONFIG.footer, ...(parsed?.footer || {}) },
      sections: Array.isArray(parsed?.sections) && parsed.sections.length > 0
        ? parsed.sections
        : DEFAULT_LANDING_CONFIG.sections,
    };
  } catch {
    return DEFAULT_LANDING_CONFIG;
  }
}

export function saveLandingConfig(next: LandingConfig): LandingConfig {
  ensureConfigFile();
  const payload: LandingConfig = {
    ...DEFAULT_LANDING_CONFIG,
    ...next,
    version: (next.version || 1) + 1,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(payload, null, 2), "utf-8");
  return payload;
}

export function resetLandingConfig(): LandingConfig {
  ensureConfigFile();
  const resetPayload: LandingConfig = {
    ...DEFAULT_LANDING_CONFIG,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(resetPayload, null, 2), "utf-8");
  return resetPayload;
}
