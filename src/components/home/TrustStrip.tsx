"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiFiverr, SiUpwork } from "react-icons/si";
import { FaStar } from "react-icons/fa";

type BrandIconType = typeof SiFiverr;
import { PLATFORM_PROOF, STATS, hasRealValue } from "@/data/site";
import { isCalm } from "@/lib/scroll";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import { ArrowIcon } from "@/components/icons";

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
      className={`${SECTION_THEME.trust.bg} border-y border-white/10 pt-8 pb-14 md:py-14`}
      aria-labelledby="trust-heading"
    >
      <div className="wrap">
        <h2 id="trust-heading" className="sr-only">
          Trust indicators
        </h2>
        <div className="mx-auto max-w-4xl">
          <dl className="mx-auto max-w-3xl grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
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
          <div className="mt-12 md:mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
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
                    className={`flex flex-col rounded-[1.75rem] bg-paper p-4 md:p-7 text-ink shadow-xl shadow-black/30 border border-white/10 transition-[translate,box-shadow,border-color] duration-300 gap-3 md:gap-4 hover:-translate-y-1 hover:bg-white md:hover:-translate-y-1 md:hover:shadow-xl md:hover:shadow-black/40 md:hover:bg-paper`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white shadow-sm md:h-14 md:w-14 md:rounded-xl">
                        <BrandIcon
                          size={26}
                          color={brand.color}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-display text-lg font-extrabold md:text-[22px]">
                        {platform.name}
                      </span>
                    </div>
                    <div className="md:mt-6 flex items-center gap-3 md:gap-6">
                      <div className="flex-1 flex items-center gap-2">
                        <FaStar className="h-5 w-5 text-accent md:h-5.5 md:w-5.5" aria-hidden="true" />
                        <div>
                          <span className="font-display text-3xl font-extrabold tabular-nums md:text-[44px]">
                            {platform.rating}
                          </span>
                          <span className="block mt-1 text-sm text-body-paper md:text-[14px]">
                            rating
                          </span>
                        </div>
                      </div>
                      <div className="w-px bg-ink/15 h-5 md:h-6" />
                      <div className="flex-1 flex items-center gap-2">
                        <div className="font-display text-3xl font-extrabold tabular-nums md:text-[44px]">
                          {platform.jobsCompleted}
                        </div>
                        <span className="block mt-1 text-sm text-body-paper md:text-[14px]">
                          jobs completed
                        </span>
                      </div>
                    </div>
                    <div className="md:mt-6 border-t pt-4 md:pt-4 flex items-center justify-between">
                      <span className="font-semibold text-[15px] text-ink">
                        View profile
                      </span>
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-colors duration-300 hover:bg-accent hover:text-ink">
                        <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                );
              },
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
