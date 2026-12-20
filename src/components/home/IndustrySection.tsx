"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  INDUSTRY_SECTION,
  INDUSTRY_CARDS,
  type IndustryCard,
} from "@/data/home";
import { useReveal } from "@/components/motion/useReveal";
import { ArrowIcon } from "@/components/icons";

const CARD_VARIANTS: Record<
  IndustryCard["variant"],
  { bg: string; top: string; zIndex: number }
> = {
  "is-yellow": { bg: "bg-[#bae5ff]", top: "3.75rem", zIndex: 3 },
  "is-blue": { bg: "bg-[#e1ffb9]", top: "7.25rem", zIndex: 4 },
  "is-green": { bg: "bg-[#ffcd51]", top: "10.75rem", zIndex: 5 },
  "is-red": { bg: "bg-[#ffb4b3]", top: "14.25rem", zIndex: 7 },
  "is-last": { bg: "bg-[#a4dcff]", top: "0rem", zIndex: 7 },
};

function IndustryCardItem({ card }: { card: IndustryCard }) {
  const variant = CARD_VARIANTS[card.variant];
  return (
    <a
      href={card.href}
      className={`isrv group static md:relative flex flex-col gap-6 overflow-visible rounded-[1rem] p-[1.25rem] pl-[2.5rem] md:flex-row md:items-stretch ${variant.bg}`}
      style={{ top: variant.top, zIndex: variant.zIndex }}
    >
      <div className="flex flex-1 flex-col gap-4">
        <div>
          <h3 className="font-display text-[20px] font-bold tracking-tight">
            <em>{card.industry}</em>
          </h3>
          <h4 className="mt-1 text-[18px] font-semibold leading-snug">
            {card.title}
          </h4>
          <p className="mt-2 text-[15px] leading-relaxed text-body">
            {card.description}
          </p>
        </div>
        <dl className="mt-1 grid grid-cols-2 gap-x-6 gap-y-2">
          {card.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[13px] text-body">{stat.label}</dt>
              <dd className="mt-0.5 text-[15px] font-semibold leading-snug">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <img
        src={card.imageSrc}
        alt={card.imageAlt}
        loading="lazy"
        className="h-44 w-full shrink-0 rounded-[0.75rem] object-cover md:w-1/2"
      />
      <div className="flex shrink-0 items-center gap-3">
        <img
          src={card.avatarSrc}
          alt={card.avatarAlt}
          loading="lazy"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold">{card.authorName}</p>
          <p className="text-[14px] text-body">{card.authorRole}</p>
        </div>
        <ArrowIcon className="h-5 w-5" />
      </div>
    </a>
  );
}

export default function IndustrySection() {
  const scopeRef = useRef<HTMLDivElement>(null);
  useReveal(scopeRef, ".isrv");

  return (
    <section
      id="industry"
      aria-labelledby="industry-h"
      className="on-paper wsec bg-paper text-ink py-16 md:py-28"
    >
      <div className="wrap" ref={scopeRef}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[720px]">
            <p className="isrv text-[14px] font-semibold uppercase tracking-[0.12em] text-body-paper">
              {INDUSTRY_SECTION.eyebrow}
            </p>
            <h2 id="industry-h" className="h2 split reveal">
              <span className="block">Proven Success in</span>
              <span className="block">
                <em>Every Industry</em>
              </span>
            </h2>
          </div>
          <Link
            href={INDUSTRY_SECTION.ctaHref}
            className="tlink isrv inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-body-paper hover:text-ink"
          >
            {INDUSTRY_SECTION.ctaLabel}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="isrv mt-10 flex flex-col gap-6">
          {INDUSTRY_CARDS.map((card) => (
            <IndustryCardItem key={card.href} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
