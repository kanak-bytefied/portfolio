"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "@/data/home";
import { PLATFORM_PROOF } from "@/data/site";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      const elements = Array.from(ref.current?.children || []);
      if (elements.length) {
        gsap.from(elements, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        });
      }
    }, ref);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="trust"
      ref={ref}
      className="py-16 md:py-20 bg-violet/30 border-y border-white/10"
      aria-labelledby="trust-heading"
    >
      <div className="wrap">
        <h2 id="trust-heading" className="sr-only">
          Trust indicators
        </h2>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center md:text-left"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <dd className="font-display font-extrabold uppercase text-3xl md:text-5xl text-lime">
                <span data-count={stat.value}>{stat.value}</span>{stat.suffix}
              </dd>
              <dt className="mt-1 text-white/60 text-sm font-medium">{stat.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-12 md:mt-16 grid grid-cols-2 gap-4 md:gap-6">
          {PLATFORM_PROOF.map((platform) => (
            <a
              key={platform.name}
              href={platform.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-card group relative rounded-2xl border border-white/15 bg-white/3 p-5 md:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-white/30 hover:bg-white/5"
              aria-label={`${platform.name} profile`}
            >
              <span className="font-display font-extrabold text-xl md:text-2xl text-lime">
                {platform.name}
              </span>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-white/70 text-sm">
                <span aria-hidden="true">★</span>
                <span className="font-semibold tabular-nums">{platform.rating}</span>
                <span className="text-white/40">/ 5.0</span>
              </div>
              <div className="mt-1 text-white/50 text-sm">
                {platform.jobs} jobs completed
              </div>
              <span
                aria-hidden="true"
                className="mt-3 inline-flex items-center gap-1 text-lime text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                View profile <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}