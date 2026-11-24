import fs from "fs";
import path from "path";
import { classifyLeadTemperature, LeadTemperature } from "./leadFunnel";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  mortgagePreApproval: string;
  temperature: LeadTemperature;
  preferredDate?: string;
  preferredTime?: string;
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

function ensureDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function saveLead(
  leadData: Omit<Lead, "id" | "createdAt" | "status" | "temperature"> & { temperature?: LeadTemperature }
): Promise<Lead> {
  ensureDirectory();
  const raw = fs.readFileSync(LEADS_FILE, "utf-8");
  let leads: Lead[] = [];
  try {
    leads = JSON.parse(raw);
  } catch {
    leads = [];
  }

  const newLead: Lead = {
    ...leadData,
    temperature: leadData.temperature || classifyLeadTemperature(leadData.mortgagePreApproval),
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "new",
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
    leads[idx] = { ...leads[idx], ...patch };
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
    return leads.map((l) => ({
      ...l,
      temperature: l.temperature || classifyLeadTemperature(l.mortgagePreApproval || ""),
    }));
  } catch {
    return [];
  }
}
