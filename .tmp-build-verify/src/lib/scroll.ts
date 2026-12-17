import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export const stopScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
};
export const startScroll = () => {
  lenis?.start();
  document.documentElement.style.overflow = "";
};

export const scrollToTarget = (target: string | number | HTMLElement) => {
  const opts = { duration: 1.6, offset: typeof target === "string" || target instanceof HTMLElement ? -90 : 0 };
  if (lenis) {
    lenis.scrollTo(target as never, opts as never);
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
};

export const isCalm = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isFine = () =>
  typeof window !== "undefined" && window.matchMedia("(hover:hover) and (pointer:fine)").matches;
