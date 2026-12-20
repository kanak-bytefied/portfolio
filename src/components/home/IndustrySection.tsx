"use client";

import Link from "next/link";
import {
  INDUSTRY_SECTION,
  INDUSTRY_CARDS,
  type IndustryCard,
} from "@/data/home";
import { ArrowIcon, MergeArrowIcon } from "@/components/icons";

const CARD_VARIANTS: Record<
  IndustryCard["variant"],
  { bg: string }
> = {
  "is-yellow": { bg: "bg-[#bae5ff]" },
  "is-blue": { bg: "bg-[#e1ffb9]" },
  "is-green": { bg: "bg-[#ffcd51]" },
  "is-red": { bg: "bg-[#ffb4b3]" },
  "is-last": { bg: "bg-[#a4dcff]" },
};

function AuthorPill({ card, className = "" }: { card: IndustryCard; className?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-[0.5rem] bg-white px-4 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <img
          src={card.avatarSrc}
          alt={card.avatarAlt}
          loading="lazy"
          className="h-12 w-12 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-ink">
            {card.authorName}
          </p>
          <p className="truncate text-[14px] text-body-paper/70">
            {card.authorRole}
          </p>
        </div>
      </div>
      <MergeArrowIcon
        size={20}
        className="shrink-0 text-[#592db5] transition-transform duration-300 group-hover:translate-x-1"
      />
    </div>
  );
}

export default function IndustrySection() {
  return (
    <section
      id="industry"
      aria-labelledby="industry-h"
      className="on-paper wsec bg-paper text-ink py-16 md:py-28"
    >
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[720px]">
            <p className="isrv text-[14px] font-semibold uppercase tracking-[0.12em] text-body-paper">
              {INDUSTRY_SECTION.eyebrow}
            </p>
            <h2 id="industry-h" className="h2 split reveal">
              <span className="block">Proven Success in</span>
              <br />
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
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:flex-wrap md:gap-x-8 md:gap-y-16">
          {INDUSTRY_CARDS.map((card) => {
            const variant = CARD_VARIANTS[card.variant];
            return (
              <a
                key={card.href}
                href={card.href}
                className={`group relative flex flex-col gap-[1.875rem] overflow-visible rounded-[1rem] p-5 text-left min-[992px]:flex-row min-[992px]:items-stretch min-[992px]:gap-[3.75rem] min-[992px]:py-5 min-[992px]:pl-10 min-[992px]:pr-5 ${variant.bg}`}
              >
                <div className="flex min-w-0 flex-1 flex-col">
                  <div>
                    <h3 className="font-display text-[20px] font-bold leading-[1.2] tracking-tight text-ink">
                      <em>{card.industry}</em>
                    </h3>
                    <h4 className="mb-4 mt-4 font-display text-[24px] font-bold leading-[1.2] tracking-tight text-ink">
                      {card.title}
                    </h4>
                    <p className="text-[15px] leading-relaxed text-body-paper/80">
                      {card.description}
                    </p>
                    <dl className="mt-[2.375rem] grid grid-cols-2 gap-x-4 gap-y-2 py-[0.625rem]">
                      {card.stats.map((stat) => (
                        <div key={stat.label}>
                          <dt className="text-[14px] leading-[1.5] text-body-paper/70">
                            {stat.label}
                          </dt>
                          <dd className="mt-0.5 font-display text-[20px] font-bold leading-[1.2] text-ink">
                            {stat.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <AuthorPill card={card} className="mt-4 hidden min-[992px]:flex" />
                  </div>
                </div>
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[0.75rem] min-[992px]:aspect-auto min-[992px]:w-auto min-[992px]:flex-1 min-[992px]:self-stretch">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <AuthorPill card={card} className="flex min-[992px]:hidden" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
