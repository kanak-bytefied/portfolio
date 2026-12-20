"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { Words } from "@/components/motion/anim";
import { useReveal } from "@/components/motion/useReveal";
import { isCalm } from "@/lib/scroll";
import { MergeArrowIcon } from "@/components/icons";
import {
  SERVICES_SHOWCASE_SECTION,
  SERVICES_SHOWCASE_CARDS,
  type ServicesShowcaseCard,
} from "@/data/home";

/** Prototype playOnce: re-add .run to replay the card visual animations. */
function playOnce(root: HTMLElement | null) {
  if (!root || isCalm()) return;
  root.classList.remove("run");
  void root.offsetWidth;
  root.classList.add("run");
}

const API_ROWS: Array<[string, string]> = [
  ["POST", "/webhooks/stripe"],
  ["GET", "/api/orders"],
  ["PUT", "/crm/contacts"],
];

const FLOW_NODES = ["Shop", "Invoice", "CRM", "Slack"];

function cardVisual(card: ServicesShowcaseCard) {
  switch (card.visual) {
    case "chat":
      return (
        <>
          <div
            className="sv-a bub bub-in text-white"
            style={{ "--i": 0 } as CSSProperties}
          >
            Can I move to the Pro plan?
          </div>
          <div
            className="sv-a bub bub-ai mt-2 self-end text-white"
            style={{ "--i": 1 } as CSSProperties}
          >
            Done. You&apos;re on Pro from today.
          </div>
          <p
            className="sv-a mt-2 inline-flex items-center gap-1.5 self-end text-[14px] text-[#FFD3B0]"
            style={{ "--i": 2 } as CSSProperties}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Approved by a person
          </p>
        </>
      );
    case "chart":
      return (
        <>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="ml">{card.metricLabel}</p>
              <p className="tabular-nums mt-1 font-display text-[28px] font-extrabold leading-none">
                {card.metricValue}
              </p>
            </div>
            <span className="mtag">{card.metricTag}</span>
          </div>
          <div className="bars mt-4" style={{ height: 76 }}>
            {(card.bars ?? []).map((h, i, arr) => (
              <span
                key={i}
                className={`bar${i === arr.length - 1 ? " hi" : ""}`}
                style={
                  { "--i": i, height: `${h}%` } as CSSProperties
                }
              />
            ))}
          </div>
        </>
      );
    case "browser":
      return (
        <>
          <div className="rounded-xl border border-white/[.10] bg-white/[.03] p-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 h-2 flex-1 rounded bg-white/10" />
            </div>
            <div
              className="sv-a mt-3 h-3 w-3/4 rounded bg-white/80"
              style={{ "--i": 0 } as CSSProperties}
            />
            <div
              className="sv-a mt-2 h-3 w-1/2 rounded bg-white/30"
              style={{ "--i": 1 } as CSSProperties}
            />
            <div
              className="sv-a mt-3 flex gap-2"
              style={{ "--i": 2 } as CSSProperties}
            >
              <span className="h-6 w-20 rounded-full bg-accent" />
              <span className="h-6 w-16 rounded-full border border-white/25" />
            </div>
          </div>
          <div
            className="sv-a mt-3 flex items-center justify-between"
            style={{ "--i": 3 } as CSSProperties}
          >
            <span className="ml">Mobile speed</span>
            <span className="mtag">98 / 100</span>
          </div>
        </>
      );
    case "flow":
      return (
        <>
          <p className="ml">New order received</p>
          <div className="flow mt-3">
            {FLOW_NODES.map((n, i) => (
              <span
                key={n}
                className="f-node sm"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="fd" />
                {n}
              </span>
            ))}
          </div>
          <p
            className="sv-a mt-3 text-[14px] text-[#FFD3B0]"
            style={{ "--i": 5 } as CSSProperties}
          >
            4 apps updated, no one lifted a finger
          </p>
        </>
      );
    case "api":
      return (
        <>
          {API_ROWS.map(([m, p], i) => (
            <div
              key={p}
              className="sv-a api-row"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="m">{m}</span>
              <span className="p">{p}</span>
              <span className="ok">200</span>
            </div>
          ))}
          <p
            className="sv-a ml mt-2"
            style={{ "--i": 3 } as CSSProperties}
          >
            3 apps in sync · 41 ms average
          </p>
        </>
      );
    case "uptime":
      return (
        <>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="ml">{card.metricLabel}</p>
              <p className="tabular-nums mt-1 font-display text-[28px] font-extrabold leading-none">
                {card.metricValue}
              </p>
            </div>
            <span className="mtag">{card.metricTag}</span>
          </div>
          <div className="up mt-4">
            {Array.from({ length: 30 }, (_, i) => (
              <span
                key={i}
                className={`bar${i === 19 ? "" : " hi"}`}
                style={
                  {
                    "--i": Math.floor(i / 2),
                    height: i === 19 ? "55%" : "100%",
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </>
      );
  }
}

export default function ServicesShowcase() {
  const { heading, subtext, linkHref, linkLabel } = SERVICES_SHOWCASE_SECTION;
  const scopeRef = useRef<HTMLDivElement>(null);
  useReveal(scopeRef, ".rvx");

  /* Prototype: play the card visuals when a card scrolls into view. */
  useEffect(() => {
    if (isCalm() || !scopeRef.current) return;
    const cards = Array.from(
      scopeRef.current.querySelectorAll<HTMLElement>("[data-play]"),
    );
    if (!cards.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          playOnce(en.target as HTMLElement);
          io.unobserve(en.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="services"
      className="svcsec on-paper bg-paper text-ink overflow-hidden py-16 md:py-28"
      aria-labelledby="svc-h"
    >
      <div className="wrap" ref={scopeRef}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[720px]">
            <h2 id="svc-h" className="h2 split reveal">
              <Words text={heading} />
            </h2>
            <p className="rvx mt-4 max-w-[560px] text-[17px] text-body-paper">
              {subtext}
            </p>
          </div>
          <Link
            href={linkHref}
            className="tlink rvx shrink-0 text-body-paper hover:text-ink"
          >
            {linkLabel}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <p className="mt-6 text-[14px] font-medium text-body-paper md:hidden">
          Swipe to see all six →
        </p>

        <div className="noscroll -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scroll-padding-inline:20px] md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {SERVICES_SHOWCASE_CARDS.map((card) => (
            <Link
              key={card.title}
              href="/services"
              data-play
              onMouseEnter={(e) => playOnce(e.currentTarget)}
              className="svc card-l lift rvx flex w-[84vw] max-w-[340px] flex-none snap-start flex-col p-2 md:w-auto md:max-w-none"
            >
              <div className="svis" aria-hidden="true">
                {cardVisual(card)}
              </div>
              <div className="flex flex-1 flex-col p-4 md:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[24px] font-bold tracking-tight">
                    {card.title}
                  </h3>
                  <span className="chip chip-p">{card.time}</span>
                </div>
                <p className="mt-2 text-[16px] text-body-paper">{card.blurb}</p>
                <p className="mt-3 text-[15px] font-medium">{card.tags}</p>
                <span className="go mt-auto inline-flex items-center gap-2 pt-5 text-base font-bold tracking-[0.02em] text-accent-ink [font-family:var(--font-outfit)]">
                  Explore <MergeArrowIcon size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
