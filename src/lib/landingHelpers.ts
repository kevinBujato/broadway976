import { BilingualText, SectionStyle } from "./landingConfig";
import { Lang } from "./i18n";

export function pickText(text: BilingualText | string | undefined, lang: Lang, fallback = ""): string {
  if (!text) return fallback;
  if (typeof text === "string") return text;
  return text[lang] || text.en || fallback;
}

export function getHeadingSizeClass(size: SectionStyle["headingSize"] = "lg"): string {
  switch (size) {
    case "sm":
      return "text-xl sm:text-2xl lg:text-3xl";
    case "md":
      return "text-2xl sm:text-3xl lg:text-4xl";
    case "xl":
      return "text-3xl sm:text-5xl lg:text-6xl";
    case "lg":
    default:
      return "text-2xl sm:text-3xl lg:text-4xl";
  }
}

export function getHeroHeadingSizeClass(size: SectionStyle["headingSize"] = "lg"): string {
  switch (size) {
    case "sm":
      return "text-2xl sm:text-3xl lg:text-4xl";
    case "md":
      return "text-3xl sm:text-4xl lg:text-[44px]";
    case "xl":
      return "text-4xl sm:text-5xl lg:text-6xl";
    case "lg":
    default:
      return "text-3xl sm:text-4xl lg:text-5xl";
  }
}

export function getPaddingYClass(padding: SectionStyle["paddingY"] = "normal"): string {
  switch (padding) {
    case "compact":
      return "py-8 sm:py-10";
    case "spacious":
      return "py-20 sm:py-28";
    case "normal":
    default:
      return "py-16 sm:py-20";
  }
}
