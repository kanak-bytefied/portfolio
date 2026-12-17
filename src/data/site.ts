export const SITE = {
  name: "SUMAN",
  email: "Suman@bytefied.com",
  // Empty until real profile URLs are set; empty links are hidden in the UI.
  github: "",
  linkedin: "",
  tagline:
    "AI automation, full stack and SaaS development for founders and growing teams.",
};

// Real site URL comes from the SITE_URL env var; empty until set
// (metadata/sitemap/robots treat empty as unset).
export const SITE_URL = (process.env.SITE_URL ?? "").replace(/\/+$/, "");

export const SITE_TITLE =
  "SUMAN — AI automation, full stack and SaaS developer";
export const SITE_DESCRIPTION = SITE.tagline;
export const OG_IMAGE = "/og.png";

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

// An empty value means unset; unset values are hidden in the UI
// (header/footer social links, contact channels) and omitted from metadata.
export const hasRealValue = (value: string) => value.trim().length > 0;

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

export const STATS = [
  { label: "Projects shipped", value: 780, suffix: "+" },
  { label: "Years building", value: 6, suffix: "+" },
  { label: "Happy clients", value: 60, suffix: "+" },
  { label: "Repeat clients", value: 87, suffix: "%" },
] as const;

const FIVERR_PROOF = {
  name: "Fiverr",
  rating: "5.0",
  jobsCompleted: "120+",
  profileUrl: "https://www.fiverr.com",
} as const;

const UPWORK_PROOF = {
  name: "Upwork",
  rating: "5.0",
  jobsCompleted: "90+",
  profileUrl: "https://www.upwork.com",
} as const;

export const PLATFORM_PROOF = [FIVERR_PROOF, UPWORK_PROOF] as const;

// Channels whose value/href is empty are hidden in the UI. Fiverr and
// Upwork URLs reference PLATFORM_PROOF above — defined once, there.
export const CONTACT_CHANNELS = [
  {
    id: "email",
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+880 1000-000000",
    href: "https://wa.me/8801000000000",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    value: FIVERR_PROOF.profileUrl,
    href: FIVERR_PROOF.profileUrl,
  },
  {
    id: "upwork",
    label: "Upwork",
    value: UPWORK_PROOF.profileUrl,
    href: UPWORK_PROOF.profileUrl,
  },
] as const;

export const PREFER_CHAT_LABEL = "Prefer chat?";

const projectsShipped =
  STATS.find((s) => s.label === "Projects shipped") ?? STATS[0];

export const HERO_PROOF = {
  name: "Suman Patwary",
  roleLine: "Work directly with the developer, first call to launch",
  avatarSrc: "/images/suman.webp",
  // Same source as the Trust strip STATS above — do not hardcode the number.
  statValue: `${projectsShipped.value}${projectsShipped.suffix}`,
  statLabel: "projects delivered",
} as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
] as const;

// Placeholder legal pages — replace bodies with the real texts before launch.
export const PRIVACY_POLICY = {
  title: "Privacy Policy",
  body: "This page is a placeholder. Replace this text with the real privacy policy before launch.",
} as const;

export const TERMS_OF_USE = {
  title: "Terms",
  body: "This page is a placeholder. Replace this text with the real terms of use before launch.",
} as const;
