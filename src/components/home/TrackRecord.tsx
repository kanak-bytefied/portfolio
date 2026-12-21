"use client";

import { useRef } from "react";
import { PLATFORM_PROOF, hasRealValue } from "@/data/site";
import { TRACK_LOGOS, TRACK_STATS, TRACK_TRUSTED_LABEL } from "@/data/home";
import { useReveal } from "@/components/motion/useReveal";
import { StarIcon } from "@/components/icons";
import Button from "@/components/Button";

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
  useReveal(scopeRef, ".tr-row");

  const logoItem = (file: string) => {
    const alt = file
      .replace(/^.*_Logo_/, "")
      .replace(/_?\s*mono\.svg$/, "")
      .replace(/[_\s]+$/, "")
      .trim();
    return (
      <li key={file} className="flex items-center justify-center px-3">
        <img
          src={`/partners/${file}`}
          alt={alt}
          className="h-14 w-auto grayscale hover:grayscale-0"
          loading="lazy"
        />
      </li>
    );
  };

  return (
    <section
      className="bg-ink text-white pb-16 md:pb-28"
      aria-label="Track record"
    >
      <div className="wrap" ref={scopeRef}>
        <div className="tr-panel mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/[.08] bg-panel">
          <dl className="stats grid grid-cols-2 md:grid-cols-4">
            {TRACK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-white/[.08] p-[22px_18px] text-center md:p-[32px_28px] [&:nth-child(odd)]:border-r [&:nth-child(-n+2)]:border-b md:[&:not(:last-child)]:border-r md:border-b-0"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display font-extrabold tabular-nums text-[46px] leading-none text-accent md:text-[56px]">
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
                    className={`flex flex-col items-center gap-3 px-5 py-4 md:px-7 md:py-5 ${rowGap}`}
                  >
                    <div className="flex shrink-0 items-center gap-x-4">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${brand.bg} font-display text-[15px] font-extrabold ${brand.fg}`}
                        aria-hidden="true"
                      >
                        {brand.letter}
                      </span>
                      <p className="flex whitespace-nowrap items-center gap-x-1.5 text-[15px] text-white">
                        <span className="font-semibold">{platform.name}</span>{" "}
                        <span className="text-body" aria-hidden="true">·</span>{" "}
                        <span className="font-semibold text-body tabular-nums">{platform.rating}</span>{" "}
                        <StarIcon className="h-3 w-3 shrink-0 text-body" />{" "}
                        <span className="text-body" aria-hidden="true">·</span>{" "}
                        <span className="font-semibold text-body">
                          {platform.jobsCompleted} jobs
                        </span>
                      </p>
                    </div>
                    <Button
                      variant="text"
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Suman on ${platform.name}, opens in a new tab`}
                      className="shrink-0 text-white"
                    >
                      View profile
                    </Button>
                  </div>
                );
              },
            )}
          </div>
        </div>
        <div className="tr-row rv mt-10 flex flex-wrap items-center justify-center gap-3 md:mt-14">
          <p className="text-[16px] font-medium text-body text-center">
            {TRACK_TRUSTED_LABEL}
          </p>
        </div>
        <div
          id="logos"
          className="mq mt-6 relative overflow-hidden"
          role="region"
          aria-label="Client logos"
        >
          <div className="mq-track flex w-max gap-[var(--gap)] animate-[mq_140s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-label="Client logos, row 1">
              {TRACK_LOGOS.slice(0, 36).map((f) => logoItem(f))}
            </ul>
            <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-hidden="true">
              {TRACK_LOGOS.slice(0, 36).map((f) => logoItem(f))}
            </ul>
          </div>
          <div className="mq-track flex w-max gap-[var(--gap)] mt-[var(--gap)] animate-[mqR_160s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-label="Client logos, row 2">
              {TRACK_LOGOS.slice(36).map((f) => logoItem(f))}
            </ul>
            <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-hidden="true">
              {TRACK_LOGOS.slice(36).map((f) => logoItem(f))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
