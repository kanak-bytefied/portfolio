export const SITE = {
  name: "SUMAN",
  email: "Suman@bytefied.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  tagline:
    "AI automation, full stack and SaaS development for founders and growing teams.",
};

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
    rating: "TODO_REAL_VALUE",
    jobs: "TODO_REAL_VALUE",
    profileUrl: "TODO_REAL_VALUE",
  },
  {
    name: "Upwork",
    rating: "TODO_REAL_VALUE",
    jobs: "TODO_REAL_VALUE",
    profileUrl: "TODO_REAL_VALUE",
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
