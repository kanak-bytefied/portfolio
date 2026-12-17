"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiFiverr, SiUpwork } from "react-icons/si";

type BrandIconType = typeof SiFiverr;
import { PLATFORM_PROOF, STATS, hasRealValue } from "@/data/site";
import { isCalm } from "@/lib/scroll";
import { SECTION_THEME } from "@/components/home/sectionTheme";

gsap.registerPlugin(ScrollTrigger);

const PLATFORM_ICONS: Record<string, { Icon: BrandIconType; color: string }> = {
  Fiverr: { Icon: SiFiverr, color: "#1DBF73" },
  Upwork: { Icon: SiUpwork, color: "#14A800" },
};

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
      className={`${SECTION_THEME.trust.bg} border-y border-white/10 py-20 md:py-28`}
      aria-labelledby="trust-heading"
    >
      <div className="wrap">
        <h2 id="trust-heading" className="sr-only">
          Trust indicators
        </h2>
        <dl className="mx-auto grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <dd className="font-display font-extrabold uppercase text-3xl md:text-5xl text-accent">
                <span data-count={stat.value}>{stat.value}</span>{stat.suffix}
              </dd>
              <dt className="mt-1 text-body text-sm font-medium">{stat.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-6">
          {PLATFORM_PROOF.filter((p) => hasRealValue(p.profileUrl)).map(
            (platform) => {
              const brand =
                PLATFORM_ICONS[platform.name] ?? PLATFORM_ICONS.Fiverr;
              const BrandIcon = brand.Icon;
              return (
                <a
                  key={platform.name}
                  href={platform.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Suman on ${platform.name}, opens in a new tab`}
                  className="group flex flex-col gap-5 rounded-[1.75rem] bg-paper p-6 text-ink shadow-xl shadow-black/30 transition-[translate,background-color] duration-300 hover:-translate-y-1 hover:bg-white 2xl:flex-row 2xl:items-center"
                >
                  <div className="flex items-center gap-4 2xl:shrink-0">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white shadow-sm">
                      <BrandIcon
                        size={36}
                        color={brand.color}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-display text-xl font-extrabold">
                      {platform.name}
                    </span>
                  </div>
                  <div className="flex items-stretch gap-5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="text-2xl leading-none text-amber-500"
                        >
                          â˜…
                        </span>
                        <span className="font-display text-4xl font-extrabold tabular-nums">
                          {platform.rating}
                        </span>
                      </div>
                      <div className="mt-1 text-sm text-body-paper">rating</div>
                    </div>
                    <span aria-hidden="true" className="w-px bg-ink/15" />
                    <div>
                      <div className="font-display text-4xl font-extrabold tabular-nums">
                        {platform.jobsCompleted}
                      </div>
                      <div className="mt-1 text-sm text-body-paper">
                        jobs completed
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold 2xl:ml-auto 2xl:shrink-0">
                    <span className="roll">
                      <span>View profile</span>
                      <span>View profile</span>
                    </span>
                    <span aria-hidden="true">â†’</span>
                  </span>
                </a>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
