"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_LINKS, SITE } from "@/data/site";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from("#giant span", {
        yPercent: 100, stagger: 0.08, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: "#giant", start: "top 98%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="pt-20 pb-8 overflow-hidden">
      <div className="wrap">
        <div className="grid sm:grid-cols-3 gap-10">
          <p className="text-white/60 max-w-xs">{SITE.tagline}</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
          <ul className="space-y-2">
            <li><a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
        <div id="giant" className="mt-16 flex justify-between font-display font-extrabold leading-[.8] text-[22vw] xl:text-[17.5rem] text-lime" aria-label="SUMAN">
          {["S", "U", "M", "A", "N"].map((ch) => <span key={ch}>{ch}</span>)}
        </div>
        <div className="mt-8 flex justify-between border-t border-white/15 pt-6 text-sm text-white/50">
          <span>© 2026 SUMAN</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
