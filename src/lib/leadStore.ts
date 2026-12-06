import fs from "fs";
import path from "path";
import { classifyLeadTemperature, LeadTemperature } from "./leadFunnel";
import { getSupabaseAdmin } from "./supabaseServer";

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
  smsStatus?: "sent" | "skipped" | "failed";
  smsDetail?: string;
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

interface LeadRow {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  mortgage_pre_approval: string;
  temperature: LeadTemperature;
  preferred_date: string | null;
  preferred_time: string | null;
  scheduled_date_iso: string | null;
  visit_status: VisitStatus;
  notes: string | null;
  status: "new" | "contacted" | "scheduled";
  source: string;
  email_preview_url: string | null;
  buyer_email_preview_url: string | null;
  whatsapp_status: "sent" | "skipped" | "failed" | null;
  whatsapp_detail: string | null;
  sms_status?: "sent" | "skipped" | "failed" | null;
  sms_detail?: string | null;
  created_at: string;
  updated_at?: string;
}

function leadToRow(lead: Lead): LeadRow {
  const row: LeadRow = {
    id: lead.id,
    full_name: lead.fullName,
    email: lead.email,
    phone: lead.phone,
    mortgage_pre_approval: lead.mortgagePreApproval,
    temperature: lead.temperature,
    preferred_date: lead.preferredDate ?? null,
    preferred_time: lead.preferredTime ?? null,
    scheduled_date_iso: lead.scheduledDateIso ?? null,
    visit_status: lead.visitStatus,
    notes: lead.notes ?? null,
    status: lead.status,
    source: lead.source,
    email_preview_url: lead.emailPreviewUrl ?? null,
    buyer_email_preview_url: lead.buyerEmailPreviewUrl ?? null,
    whatsapp_status: lead.whatsappStatus ?? null,
    whatsapp_detail: lead.whatsappDetail ?? null,
    created_at: lead.createdAt,
    updated_at: new Date().toISOString(),
  };
  if (lead.smsStatus !== undefined) row.sms_status = lead.smsStatus;
  if (lead.smsDetail !== undefined) row.sms_detail = lead.smsDetail;
  return row;
}

function rowToLead(row: LeadRow): Lead {
  const createdYear = row.created_at ? new Date(row.created_at).getFullYear() : new Date().getFullYear();
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    mortgagePreApproval: row.mortgage_pre_approval,
    temperature: row.temperature || classifyLeadTemperature(row.mortgage_pre_approval || ""),
    preferredDate: row.preferred_date ?? undefined,
    preferredTime: row.preferred_time ?? undefined,
    scheduledDateIso: row.scheduled_date_iso || parseLeadDateToIso(row.preferred_date ?? undefined, createdYear),
    visitStatus: row.visit_status || "pending",
    notes: row.notes ?? undefined,
    createdAt: row.created_at,
    status: row.status || "new",
    source: row.source || "Hero Landing Form",
    emailPreviewUrl: row.email_preview_url ?? undefined,
    buyerEmailPreviewUrl: row.buyer_email_preview_url ?? undefined,
    whatsappStatus: row.whatsapp_status ?? undefined,
    whatsappDetail: row.whatsapp_detail ?? undefined,
    smsStatus: row.sms_status ?? undefined,
    smsDetail: row.sms_detail ?? undefined,
  };
}

export async function saveLead(
  leadData: Omit<Lead, "id" | "createdAt" | "status" | "temperature" | "visitStatus"> & {
    temperature?: LeadTemperature;
    visitStatus?: VisitStatus;
  }
): Promise<Lead> {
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

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .insert(leadToRow(newLead))
      .select("*")
      .single();
    if (error) {
      throw new Error(`Supabase saveLead failed: ${error.message}`);
    }
    return rowToLead(data as LeadRow);
  }

  ensureDirectory();
  const raw = fs.readFileSync(LEADS_FILE, "utf-8");
  let leads: Lead[] = [];
  try {
    leads = JSON.parse(raw);
  } catch {
    leads = [];
  }

  leads.unshift(newLead);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  return newLead;
}

export async function updateLead(id: string, patch: Partial<Lead>): Promise<Lead | null> {
  const nextPatch = { ...patch };
  if (nextPatch.preferredDate && !nextPatch.scheduledDateIso) {
    const parsed = parseLeadDateToIso(nextPatch.preferredDate);
    if (parsed) nextPatch.scheduledDateIso = parsed;
  }

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const dbPatch: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (nextPatch.fullName !== undefined) dbPatch.full_name = nextPatch.fullName;
    if (nextPatch.email !== undefined) dbPatch.email = nextPatch.email;
    if (nextPatch.phone !== undefined) dbPatch.phone = nextPatch.phone;
    if (nextPatch.mortgagePreApproval !== undefined) {
      dbPatch.mortgage_pre_approval = nextPatch.mortgagePreApproval;
    }
    if (nextPatch.temperature !== undefined) dbPatch.temperature = nextPatch.temperature;
    if (nextPatch.preferredDate !== undefined) dbPatch.preferred_date = nextPatch.preferredDate;
    if (nextPatch.preferredTime !== undefined) dbPatch.preferred_time = nextPatch.preferredTime;
    if (nextPatch.scheduledDateIso !== undefined) dbPatch.scheduled_date_iso = nextPatch.scheduledDateIso;
    if (nextPatch.visitStatus !== undefined) dbPatch.visit_status = nextPatch.visitStatus;
    if (nextPatch.notes !== undefined) dbPatch.notes = nextPatch.notes;
    if (nextPatch.status !== undefined) dbPatch.status = nextPatch.status;
    if (nextPatch.source !== undefined) dbPatch.source = nextPatch.source;
    if (nextPatch.emailPreviewUrl !== undefined) dbPatch.email_preview_url = nextPatch.emailPreviewUrl;
    if (nextPatch.buyerEmailPreviewUrl !== undefined) {
      dbPatch.buyer_email_preview_url = nextPatch.buyerEmailPreviewUrl;
    }
    if (nextPatch.whatsappStatus !== undefined) dbPatch.whatsapp_status = nextPatch.whatsappStatus;
    if (nextPatch.whatsappDetail !== undefined) dbPatch.whatsapp_detail = nextPatch.whatsappDetail;
    if (nextPatch.smsStatus !== undefined) dbPatch.sms_status = nextPatch.smsStatus;
    if (nextPatch.smsDetail !== undefined) dbPatch.sms_detail = nextPatch.smsDetail;

    let { data, error } = await supabase
      .from("leads")
      .update(dbPatch)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (
      error &&
      ("sms_status" in dbPatch || "sms_detail" in dbPatch) &&
      /sms_status|sms_detail|PGRST204|42703/i.test(`${error.code || ""} ${error.message || ""}`)
    ) {
      delete dbPatch.sms_status;
      delete dbPatch.sms_detail;
      ({ data, error } = await supabase
        .from("leads")
        .update(dbPatch)
        .eq("id", id)
        .select("*")
        .maybeSingle());
    }

    if (error) {
      throw new Error(`Supabase updateLead failed: ${error.message}`);
    }
    return data ? rowToLead(data as LeadRow) : null;
  }

  ensureDirectory();
  try {
    const raw = fs.readFileSync(LEADS_FILE, "utf-8");
    const leads: Lead[] = JSON.parse(raw);
    const idx = leads.findIndex((l) => l.id === id);
    if (idx === -1) return null;

    leads[idx] = { ...leads[idx], ...nextPatch };
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
    return leads[idx];
  } catch {
    return null;
  }
}

export async function getLeads(): Promise<Lead[]> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      throw new Error(`Supabase getLeads failed: ${error.message}`);
    }
    return ((data || []) as LeadRow[]).map(rowToLead);
  }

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
