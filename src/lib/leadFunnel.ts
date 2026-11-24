export type LeadTemperature = "hot" | "warm" | "cold";

export interface FunnelTemplate {
  subject: string;
  body: string;
}

export interface FunnelTemplates {
  hot: FunnelTemplate;
  warm: FunnelTemplate;
  cold: FunnelTemplate;
}

/**
 * Classifies a buyer lead into Hot, Warm, or Cold based on their mortgage pre-approval selection.
 */
export function classifyLeadTemperature(mortgagePreApproval: string): LeadTemperature {
  const val = mortgagePreApproval.toLowerCase();
  if (
    val.includes("pre-approved") ||
    val.includes("pre-aprobado") ||
    val.includes("cash") ||
    val.includes("contado")
  ) {
    return "hot";
  }
  if (val.includes("working") || val.includes("lender") || val.includes("proceso") || val.includes("banco")) {
    return "warm";
  }
  return "cold";
}

export const DEFAULT_FUNNEL_TEMPLATES: FunnelTemplates = {
  hot: {
    subject: "VIP Priority Tour Confirmed — 976 Broadway, Greater Boston",
    body:
      "Hi {{fullName}},\n\n" +
      "Thank you for scheduling your private walk-through at 976 Broadway (Preferred slot: {{tourSlot}}).\n\n" +
      "Since you indicated \"{{financing}}\", you qualify for our Fast-Track VIP Buyer Packet, including:\n" +
      "• Priority 1-on-1 showing with specialist Joel Rubiera\n" +
      "• Full 12-Month Builder Warranty coverage details\n" +
      "• Direct closing timeline & architectural blueprints\n\n" +
      "Need immediate access? Call or text Joel directly at (617) 388-9697.",
  },
  warm: {
    subject: "Your Walk-Through & Lender Packet — 976 Broadway, Boston Metro",
    body:
      "Hi {{fullName}},\n\n" +
      "We received your showing request for 976 Broadway ({{tourSlot}}).\n\n" +
      "Because you are currently working with a lender ({{financing}}), we have prepared our Property Spec Sheet, 2026 Energy Code rating, and 12-Month Builder Warranty summary so your loan officer can finalize your numbers smoothly.\n\n" +
      "Feel free to reply to this email or call/text (617) 388-9697 with any questions before your tour.",
  },
  cold: {
    subject: "Financing Guide & $15K Credit Options — 976 Broadway, Boston Metro",
    body:
      "Hi {{fullName}},\n\n" +
      "Thank you for your interest in 976 Broadway! We noticed you selected \"{{financing}}\".\n\n" +
      "Many Greater Boston buyers start right where you are. We can connect you with local Massachusetts lending partners offering fast pre-approvals, low down-payment options, and closing cost / rate-buydown incentives.\n\n" +
      "Whenever you're ready to tour ({{tourSlot}}) or explore numbers with zero pressure, reach out at (617) 388-9697.",
  },
};

export function renderFunnelText(
  template: string,
  vars: {
    fullName: string;
    phone: string;
    email: string;
    financing: string;
    tourSlot: string;
  }
): string {
  return template
    .replace(/\{\{fullName\}\}/g, vars.fullName)
    .replace(/\{\{phone\}\}/g, vars.phone)
    .replace(/\{\{email\}\}/g, vars.email)
    .replace(/\{\{financing\}\}/g, vars.financing)
    .replace(/\{\{tourSlot\}\}/g, vars.tourSlot);
}
