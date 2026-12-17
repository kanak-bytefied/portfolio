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
