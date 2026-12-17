export const SECTION_THEME = {
  hero: { bg: "bg-ink", fg: "text-white" },
  trust: { bg: "bg-ink", fg: "text-white" },
  work: { bg: "bg-paper", fg: "text-ink" },
  testimonials: { bg: "bg-ink", fg: "text-white" },
  services: { bg: "bg-paper", fg: "text-ink" },
  whyMe: { bg: "bg-ink", fg: "text-white" },
  process: { bg: "bg-paper", fg: "text-ink" },
  engagement: { bg: "bg-ink", fg: "text-white" },
  tech: { bg: "bg-paper", fg: "text-ink" },
  about: { bg: "bg-ink", fg: "text-white" },
  faq: { bg: "bg-paper", fg: "text-ink" },
  cta: { bg: "bg-accent", fg: "text-ink" },
} as const;

export type SectionThemeKey = keyof typeof SECTION_THEME;

export function sectionBg(key: SectionThemeKey) {
  return SECTION_THEME[key].bg;
}

export function sectionFg(key: SectionThemeKey) {
  return SECTION_THEME[key].fg;
}

