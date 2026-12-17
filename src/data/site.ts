export const SITE = {
  name: "SUMAN",
  email: "Suman@bytefied.com",
  github: "TODO_REAL_VALUE",
  linkedin: "TODO_REAL_VALUE",
  tagline:
    "AI automation, full stack and SaaS development for founders and growing teams.",
};

// Real site URL comes from the SITE_URL env var; until it is set this stays
// a clearly marked placeholder (metadata/sitemap/robots treat it as unset).
export const SITE_URL = (
  process.env.SITE_URL ?? "TODO_REAL_VALUE"
).replace(/\/+$/, "") || "TODO_REAL_VALUE";

export const SITE_TITLE =
  "SUMAN — AI automation, full stack and SaaS developer";
export const SITE_DESCRIPTION = SITE.tagline;
export const OG_IMAGE = "/og.png";

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

// A link/value still containing this marker is a placeholder and must
// be hidden in the UI (header/footer social links, contact channels).
export const hasRealValue = (value: string) =>
  !value.includes("TODO_REAL_VALUE");

export const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Case Study", href: "/case-study" },
  { label: "About", href: "/about" },
] as const;

export const art = (name: string) => `/art/${name}.webp`;
export const shot = (slug: string) => `/work/${slug}.webp`;
export const shotBefore = (slug: string) => `/work/${slug}-before.webp`;

export const PLATFORM_PROOF = [
  {
    name: "Fiverr",
    rating: "5.0", // DEMO_VALUE: replace before production
    jobs: "120+", // DEMO_VALUE: replace before production
    profileUrl: "https://www.fiverr.com", // DEMO_VALUE: replace before production
  },
  {
    name: "Upwork",
    rating: "5.0", // DEMO_VALUE: replace before production
    jobs: "90+", // DEMO_VALUE: replace before production
    profileUrl: "https://www.upwork.com", // DEMO_VALUE: replace before production
  },
] as const;

// Channels whose value/href is still a TODO placeholder are hidden in the UI.
export const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "Email",
    value: "Suman@bytefied.com",
    href: "mailto:Suman@bytefied.com",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "TODO_REAL_VALUE",
    href: "TODO_REAL_VALUE",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    value: "TODO_REAL_VALUE",
    href: "TODO_REAL_VALUE",
  },
  {
    id: "upwork",
    label: "Upwork",
    value: "TODO_REAL_VALUE",
    href: "TODO_REAL_VALUE",
  },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
] as const;

// Placeholder legal pages — replace bodies with the real texts before launch.
export const PRIVACY_POLICY = {
  title: "Privacy Policy",
  body: "TODO_REAL_VALUE — This page is a placeholder. Replace this text with the real privacy policy before launch.",
} as const;

export const TERMS_OF_USE = {
  title: "Terms",
  body: "TODO_REAL_VALUE — This page is a placeholder. Replace this text with the real terms of use before launch.",
} as const;
