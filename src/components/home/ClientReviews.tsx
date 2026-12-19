"use client";

import { useEffect, useRef } from "react";
import { PLATFORM_PROOF, hasRealValue } from "@/data/site";
import { WORK_REVIEWS, REVIEW_FOOTNOTE } from "@/data/home";
import { useReveal } from "@/components/motion/useReveal";
import { Words } from "@/components/motion/anim";

const PLATFORM_BADGE: Record<string, { letter: string; bg: string; fg: string }> = {
  Fiverr: { letter: "fi", bg: "bg-[#1DBF73]", fg: "text-ink" },
  Upwork: { letter: "Up", bg: "bg-[#14A800]", fg: "text-white" },
};

const QUOTE_SVG = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="#FE7B1C" aria-hidden="true">
    <path d="M4 18v-5.5C4 8.4 6.3 6 10 5.5v2.6C8.1 8.6 7.3 9.8 7.2 11.5H10V18H4zm10 0v-5.5c0-4.1 2.3-6.5 6-7v2.6c-1.9.5-2.7 1.7-2.8 3.4H20V18h-6z" />
  </svg>
);

const STAR_SVG = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#FE7B1C" aria-hidden="true">
    <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
  </svg>
);

function revItem(r: (typeof WORK_REVIEWS)[number]) {
  const initials = r.n
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <li key={r.q} className="rcard card-d lift flex w-[300px] flex-col whitespace-normal rounded-[24px] border border-white/[.08] bg-panel p-6 text-white transition-colors transition-transform duration-250 md:w-[380px] md:p-7 hover:border-white/25 hover:-translate-y-1">
      <div className="flex items-center justify-between gap-3">
        {QUOTE_SVG}
        <span className="inline-flex gap-0.5" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <STAR_SVG key={i} />
          ))}
        </span>
      </div>
      <blockquote className="rq mt-4 text-[16px] leading-relaxed text-white">{r.q}</blockquote>
      <div className="mt-auto flex items-center gap-3 pt-6">
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/[.08] text-[14px] font-semibold text-white" aria-hidden="true">
          {initials}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold text-white">{r.n}</span>
          <span className="block text-[14px] text-body">{`${r.r}, ${r.c}`}</span>
        </span>
        <span className="chip chip-d flex-none inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/[.08] bg-white/[.04] px-3 py-1 text-[14px] font-medium leading-[1.2] text-white">
          {r.s}
        </span>
      </div>
    </li>
  );
}

export default function ClientReviews() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const mqRef = useRef<HTMLDivElement>(null);
  useReveal(scopeRef, ".rvx");

  useEffect(() => {
    const el = mqRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => el.classList.toggle("off", !en.isIntersecting));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const trackBase =
    "mq-track flex w-max gap-[var(--gap)] group-hover/mqwrap:[animation-play-state:paused]";

  return (
    <section className="revsec tex bg-ink text-white overflow-hidden py-16 md:py-28" aria-labelledby="rev-h">
      <div className="wrap" ref={scopeRef}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[720px]">
            <h2 id="rev-h" className="h2 split reveal text-white leading-[1.04] tracking-[-0.035em]">
              <Words text="What clients say after launch." />
            </h2>
            <p className="rvx mt-4 max-w-[520px] text-[17px] text-body">
              Short notes from founders and teams once their projects went live.
            </p>
          </div>
          <div className="rvx flex flex-wrap gap-3">
            {PLATFORM_PROOF.filter((p) => hasRealValue(p.profileUrl)).map((platform) => {
              const badge = PLATFORM_BADGE[platform.name] ?? PLATFORM_BADGE.Fiverr;
              return (
                <span key={platform.name} className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[.10] bg-panel px-4 text-[15px]">
                  <span className={`grid h-7 w-7 place-items-center rounded-full ${badge.bg} text-[14px] font-extrabold ${badge.fg}`} aria-hidden="true">
                    {badge.letter}
                  </span>
                  <span className="font-semibold text-white">{platform.rating}</span>{" "}
                  <span className="text-body">{`on ${platform.name}`}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <div id="revmq" ref={mqRef} className="mq group/mqwrap mt-10 md:mt-14 relative overflow-hidden" role="region" aria-label="Client reviews" style={{ "--gap": "20px" } as React.CSSProperties}>
        <div className={`${trackBase} animate-[mq_95s_linear_infinite]`}>
          <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-label="Reviews, row 1">
            {WORK_REVIEWS.slice(0, 5).map((r) => revItem(r))}
          </ul>
          <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-hidden="true">
            {WORK_REVIEWS.slice(0, 5).map((r) => revItem(r))}
          </ul>
        </div>
        <div className={`${trackBase} mt-[var(--gap)] animate-[mqR_110s_linear_infinite]`}>
          <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-label="Reviews, row 2">
            {WORK_REVIEWS.slice(5).map((r) => revItem(r))}
          </ul>
          <ul className="mq-list flex flex-none items-stretch gap-[var(--gap)]" aria-hidden="true">
            {WORK_REVIEWS.slice(5).map((r) => revItem(r))}
          </ul>
        </div>
      </div>
      <div className="wrap mt-6 flex flex-wrap items-center justify-start gap-3">
        <p className="text-[14px] text-body">{REVIEW_FOOTNOTE}</p>
      </div>
    </section>
  );
}
