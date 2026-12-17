"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  CONTACT_CHANNELS,
  LEGAL_LINKS,
  NAV_LINKS,
  SITE,
  SOCIAL_LINKS,
  hasRealValue,
} from "@/data/site";
import { isCalm } from "@/lib/scroll";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();
  // Hide any social/platform link whose URL is not set yet.
  const socialLinks = SOCIAL_LINKS.filter((l) => hasRealValue(l.href));
  const platformLinks = CONTACT_CHANNELS.filter(
    (c) => (c.id === "fiverr" || c.id === "upwork") && hasRealValue(c.href),
  );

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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          <p className="text-white/60 max-w-xs">{SITE.tagline}</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="min-h-[44px] flex items-center text-[15px]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            {socialLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center text-[15px]"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {platformLinks.map((c) => (
              <li key={c.id}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center text-[15px]"
                >
                  {c.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={SITE.phoneHref}
                className="min-h-[44px] flex items-center text-[15px]"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="min-h-[44px] flex items-center text-[15px]"
              >
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
        <div
          id="giant"
          className="mt-16 flex justify-between font-display font-extrabold leading-[.8] text-[22vw] xl:text-[17.5rem] text-accent"
          aria-label="SUMAN"
        >
          {["S", "U", "M", "A", "N"].map((ch) => (
            <span key={ch}>{ch}</span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/50">
          <span>© 2026 SUMAN</span>
          <nav aria-label="Legal" className="flex gap-6">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

