import fs from "fs";
import path from "path";
import { classifyLeadTemperature, LeadTemperature } from "./leadFunnel";

export type VisitStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  mortgagePreApproval: string;
  temperature: LeadTemperature;
  preferredDate?: string;
  preferredTime?: string;
  scheduledDateIso?: string;
  visitStatus: VisitStatus;
  notes?: string;
  createdAt: string;
  status: "new" | "contacted" | "scheduled";
  source: string;
  emailPreviewUrl?: string;
  buyerEmailPreviewUrl?: string;
  whatsappStatus?: "sent" | "skipped" | "failed";
  whatsappDetail?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

const MONTHS_MAP: Record<string, number> = {
  jan: 0, ene: 0,
  feb: 1,
  mar: 2,
  apr: 3, abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7, ago: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11, dic: 11,
};

/**
 * Resolves strings like "Nov 26", "Tue, Nov 24", "2026-11-26" into YYYY-MM-DD.
 * Returns undefined for flexible ranges like "Full Week (...)" or empty strings.
 */
export function parseLeadDateToIso(preferredDate?: string, fallbackYear?: number): string | undefined {
  if (!preferredDate) return undefined;
  const trimmed = preferredDate.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  if (trimmed.toLowerCase().includes("week") || trimmed.toLowerCase().includes("semana")) {
    return undefined;
  }

  // Match e.g. "Nov 26", "Tue, Nov 24", "24 nov", "nov. 24"
  const matchMonthDay = trimmed.match(/([a-zA-Záéíóú]+)\.?\s+(\d{1,2})/i);
  const matchDayMonth = trimmed.match(/(\d{1,2})\s+(?:de\s+)?([a-zA-Záéíóú]+)\.?/i);

  let monthIdx: number | undefined;
  let dayNum: number | undefined;

  if (matchMonthDay) {
    const key = matchMonthDay[1].toLowerCase().slice(0, 3);
    if (key in MONTHS_MAP) {
      monthIdx = MONTHS_MAP[key];
      dayNum = Number(matchMonthDay[2]);
    }
  } else if (matchDayMonth) {
    const key = matchDayMonth[2].toLowerCase().slice(0, 3);
    if (key in MONTHS_MAP) {
      monthIdx = MONTHS_MAP[key];
      dayNum = Number(matchDayMonth[1]);
    }
  }

  if (monthIdx !== undefined && dayNum && dayNum >= 1 && dayNum <= 31) {
    const year = fallbackYear || new Date().getFullYear();
    const mm = String(monthIdx + 1).padStart(2, "0");
    const dd = String(dayNum).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }

  return undefined;
}

function ensureDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function saveLead(
  leadData: Omit<Lead, "id" | "createdAt" | "status" | "temperature" | "visitStatus"> & {
    temperature?: LeadTemperature;
    visitStatus?: VisitStatus;
  }
): Promise<Lead> {
  ensureDirectory();
  const raw = fs.readFileSync(LEADS_FILE, "utf-8");
  let leads: Lead[] = [];
  try {
    leads = JSON.parse(raw);
  } catch {
    leads = [];
  }

  const resolvedIso =
    leadData.scheduledDateIso || parseLeadDateToIso(leadData.preferredDate, new Date().getFullYear());

  const newLead: Lead = {
    ...leadData,
    temperature: leadData.temperature || classifyLeadTemperature(leadData.mortgagePreApproval),
    scheduledDateIso: resolvedIso,
    visitStatus: leadData.visitStatus || "pending",
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: resolvedIso ? "scheduled" : "new",
  };

  leads.unshift(newLead);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  return newLead;
}

export async function updateLead(id: string, patch: Partial<Lead>): Promise<Lead | null> {
  ensureDirectory();
  try {
    const raw = fs.readFileSync(LEADS_FILE, "utf-8");
    const leads: Lead[] = JSON.parse(raw);
    const idx = leads.findIndex((l) => l.id === id);
    if (idx === -1) return null;

    const nextPatch = { ...patch };
    if (nextPatch.preferredDate && !nextPatch.scheduledDateIso) {
      const parsed = parseLeadDateToIso(nextPatch.preferredDate);
      if (parsed) nextPatch.scheduledDateIso = parsed;
    }

    leads[idx] = { ...leads[idx], ...nextPatch };
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
    return leads[idx];
  } catch {
    return null;
  }
}

export async function getLeads(): Promise<Lead[]> {
  ensureDirectory();
  try {
    const raw = fs.readFileSync(LEADS_FILE, "utf-8");
    const leads: Lead[] = JSON.parse(raw);
    return leads.map((l) => {
      const createdYear = l.createdAt ? new Date(l.createdAt).getFullYear() : new Date().getFullYear();
      return {
        ...l,
        temperature: l.temperature || classifyLeadTemperature(l.mortgagePreApproval || ""),
        scheduledDateIso: l.scheduledDateIso || parseLeadDateToIso(l.preferredDate, createdYear),
        visitStatus: l.visitStatus || "pending",
      };
    });
  } catch {
    return [];
  }
}
