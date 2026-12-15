"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis, getLenis, isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (isCalm()) return;
    const lenis = new Lenis({ lerp: 0.085 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // anchor clicks (same-page hash links, incl. header offset)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = href === "#top" ? null : document.querySelector(href);
      e.preventDefault();
      if (href === "#top") lenis.scrollTo(0, { duration: 1.6 });
      else if (el) lenis.scrollTo(el as HTMLElement, { duration: 1.6, offset: -90 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(t);
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // on route change: jump to hash target if present, else top; refresh triggers
  useEffect(() => {
    const lenis = getLenis();
    const hash = window.location.hash;
    const t = setTimeout(() => {
      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.2, offset: -90 });
          else (el as HTMLElement).scrollIntoView();
        }
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(t);
  }, [pathname]);

  return <>{children}</>;
}
