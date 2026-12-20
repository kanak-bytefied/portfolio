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

function IndustryCardItem({ card }: { card: IndustryCard }) {
  return (
    <a
      href={card.href}
      className="isrv group flex flex-col overflow-hidden rounded-[24px] border border-ink/10 bg-white text-ink"
    >
      <img
        src={card.imageSrc}
        alt={card.imageAlt}
        loading="lazy"
        className="h-44 w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-[22px] font-bold tracking-tight">
          <em>{card.industry}</em>
        </h3>
        <h4 className="text-[18px] font-semibold leading-snug">
          {card.title}
        </h4>
        <p className="text-[15px] leading-relaxed text-body">
          {card.description}
        </p>
        <dl className="mt-1 grid grid-cols-2 gap-x-6 gap-y-2">
          {card.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[14px] text-body">{stat.label}</dt>
              <dd className="mt-0.5 font-semibold leading-snug">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-4">
          <img
            src={card.avatarSrc}
            alt={card.avatarAlt}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">{card.authorName}</p>
            <p className="text-[14px] text-body">{card.authorRole}</p>
          </div>
        </div>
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
        <div className="isrv mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_CARDS.map((card) => (
            <IndustryCardItem key={card.href} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
