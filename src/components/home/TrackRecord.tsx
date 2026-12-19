"use client";

import { useRef } from "react";
import { PLATFORM_PROOF, hasRealValue } from "@/data/site";
import { TRACK_STATS } from "@/data/home";
import { useReveal } from "@/components/motion/useReveal";
import { ArrowIcon, StarIcon } from "@/components/icons";

const PLATFORM_BRAND: Record<
  string,
  { letter: string; bg: string; fg: string }
> = {
  Fiverr: { letter: "fi", bg: "bg-[#1DBF73]", fg: "text-ink" },
  Upwork: { letter: "Up", bg: "bg-[#14A800]", fg: "text-white" },
};

export default function TrackRecord() {
  const scopeRef = useRef<HTMLDivElement>(null);
  useReveal(scopeRef, ".tr-panel");

  return (
    <section
      className="bg-ink text-white pb-16 md:pb-28"
      aria-label="Track record"
    >
      <div className="wrap" ref={scopeRef}>
        <div className="tr-panel overflow-hidden rounded-[28px] border border-white/[.08] bg-panel">
          <dl className="stats grid grid-cols-2 md:grid-cols-4">
            {TRACK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-white/[.08] p-[22px_18px] md:p-[32px_28px] [&:nth-child(odd)]:border-r [&:nth-child(-n+2)]:border-b md:[&:not(:last-child)]:border-r md:border-b-0"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display tabular-nums text-[46px] leading-none text-accent md:text-[56px]">
                  <span data-count={stat.value}>{stat.value}</span>
                  {stat.tail}
                  {stat.suffix}
                </dd>
                <dd className="mt-2 text-[15px] text-body">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <div className="grid border-t border-white/[.08] md:grid-cols-2">
            {PLATFORM_PROOF.filter((p) => hasRealValue(p.profileUrl)).map(
              (platform, index) => {
                const brand =
                  PLATFORM_BRAND[platform.name] ?? PLATFORM_BRAND.Fiverr;
                const rowGap =
                  index === 1
                    ? "border-t border-white/[.08] md:border-l md:border-t-0"
                    : "";
                return (
                  <div
                    key={platform.name}
                    className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 md:px-7 md:py-5 ${rowGap}`}
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-full ${brand.bg} font-display text-[15px] font-extrabold ${brand.fg}`}
                      aria-hidden="true"
                    >
                      {brand.letter}
                    </span>
                    <p className="text-[15px] text-white">
                      <span className="font-semibold">{platform.name}</span>{" "}
                      <span className="text-body">
                        · {platform.rating}{" "}
                        <StarIcon className="inline h-3 w-3 text-body" /> ·{" "}
                        {platform.jobsCompleted} jobs
                      </span>
                    </p>
                    <a
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Suman on ${platform.name}, opens in a new tab`}
                      className="tlink group ml-auto inline-flex min-h-11 items-center gap-1.5 font-semibold text-[15px] text-white"
                    >
                      View profile{" "}
                      <ArrowIcon className="arr h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                );
              },
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
