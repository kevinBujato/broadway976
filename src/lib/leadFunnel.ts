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
    subject: "Private Tour Request Received — 976 Broadway, Haverhill",
    body:
      "Hi {{fullName}},\n\n" +
      "Thank you for scheduling a private tour of 976 Broadway, Haverhill, MA 01832 (Preferred slot: {{tourSlot}}).\n\n" +
      "Since you noted \"{{financing}}\", I have prepared the full property details for your visit:\n" +
      "- Architectural floor plans and room dimensions\n" +
      "- Complete interior finish and appliance specifications\n" +
      "- 12-Month Builder Warranty coverage summary\n\n" +
      "If you need to adjust your tour time or have questions beforehand, reply to this email or call/text me at (617) 388-9697.\n\n" +
      "Best regards,\nJoel Rubiera",
  },
  warm: {
    subject: "Tour Details & Property Spec Sheet — 976 Broadway, Haverhill",
    body:
      "Hi {{fullName}},\n\n" +
      "Thank you for your interest in 976 Broadway, Haverhill, MA 01832 (Preferred slot: {{tourSlot}}).\n\n" +
      "Since you are currently working with a lender ({{financing}}), I have put together the Property Spec Sheet, 2026 Energy Code rating, and 12-Month Builder Warranty details so you can share them with your loan officer.\n\n" +
      "Feel free to reply to this email or reach me at (617) 388-9697 to confirm any details before your walk-through.\n\n" +
      "Best regards,\nJoel Rubiera",
  },
  cold: {
    subject: "Property Overview & Financing Resources — 976 Broadway, Haverhill",
    body:
      "Hi {{fullName}},\n\n" +
      "Thank you for reaching out about 976 Broadway, Haverhill, MA 01832.\n\n" +
      "I noticed you selected \"{{financing}}\". Many buyers in Haverhill and Greater Boston start at this stage, and I would be glad to share local Massachusetts lender contacts who can walk you through pre-approval steps and available buyer programs.\n\n" +
      "Whenever you are ready to tour ({{tourSlot}}) or discuss numbers with zero pressure, reply here or call/text (617) 388-9697.\n\n" +
      "Best regards,\nJoel Rubiera",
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
