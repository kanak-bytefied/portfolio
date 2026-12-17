"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { NAV_LINKS, SITE } from "@/data/site";
import { isCalm } from "@/lib/scroll";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Giant-letters entrance. The reference uses a ScrollTrigger tween
  // (start "top 98%"), but in this app the trigger's measured start goes
  // stale in dev: it was recorded before the process pin-spacer grew the
  // document, so the letters animated ~1000px too early, off-screen.
  // Triggering from the live rect on scroll is measure-accurate at all
  // times and re-arms on every route (the Footer persists across SPA
  // navigations, unlike the reference's per-page reloads).
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const spans = ref.current.querySelectorAll<HTMLElement>("#giant span");
    if (!spans.length) return;

    let played = false;
    let raf = 0;
    gsap.set(spans, { yPercent: 100 });

    const check = () => {
      raf = 0;
      if (played) return;
      const giant = ref.current?.querySelector("#giant");
      if (!giant) return;
      const top = giant.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.98) {
        played = true;
        gsap.to(spans, {
          yPercent: 0,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
          overwrite: true,
        });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(check);
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      gsap.killTweensOf(spans);
      gsap.set(spans, { clearProps: "transform" });
    };
  }, [pathname]);

  return (
    <footer ref={ref} className="pt-20 pb-8 overflow-hidden">
      <div className="wrap">
        <div className="grid sm:grid-cols-3 gap-10">
          <p className="text-white/60 max-w-xs">{SITE.tagline}</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            <li>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="tel:01785396746">01785396746</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
        <div
          id="giant"
          className="mt-16 flex justify-between font-display font-extrabold leading-[.8] text-[22vw] xl:text-[17.5rem] text-lime"
          aria-label="SUMAN"
        >
          {["S", "U", "M", "A", "N"].map((ch) => (
            <span key={ch}>{ch}</span>
          ))}
        </div>
        <div className="mt-8 flex justify-between border-t border-white/15 pt-6 text-sm text-white/50">
          <span>© 2026 SUMAN</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
