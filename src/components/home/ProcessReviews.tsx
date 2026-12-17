"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROCESS_SECTION,
  PROCESS_STEPS,
  REVIEWS,
  REVIEWS_SECTION,
} from "@/data/home";
import { PLATFORM_PROOF } from "@/data/site";
import { isCalm } from "@/lib/scroll";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import { ArrowIcon, StarIcon } from "@/components/icons";
import { SectionHeader } from "@/components/home/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

/* -------- Static process steps (5-column row, vertical on mobile) -------- */
export function ProcessPin() {
  const section = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Simple stagger reveal on enter only. Guarded by isCalm() so
  // prefers-reduced-motion users see the static layout.
  useEffect(() => {
    if (isCalm() || !section.current || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".step", {
        y: 24,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, section);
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
      id="process"
      ref={section}
      className={`relative ${SECTION_THEME.process.bg} ${SECTION_THEME.process.fg} rounded-4xl md:rounded-[3rem] overflow-hidden`}
    >
      <div className="wrap py-14 md:py-28">
        <h2 className="h2 split reveal">{PROCESS_SECTION.heading}</h2>
        <p className="mt-4 text-ink text-lg max-w-xl">
          {PROCESS_SECTION.subtext}
        </p>
        <div
          ref={gridRef}
          className="mt-8 relative grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6"
        >
          {/* Desktop: thin connector line behind the row of cards */}
          <div className="hidden md:block absolute inset-x-0 top-1/2 h-[1px] bg-ink/20 -z-10" />
          {/* Mobile: connector line on the left */}
          <div className="block md:hidden absolute left-[16px] inset-y-0 w-[1px] bg-ink/20 -z-10" />
          {PROCESS_STEPS.map(([n, w, d], i) => (
            <article
              key={n}
              className={`step relative flex flex-col gap-2 ${i > 0 ? "mt-5" : ""} rounded-xl border border-ink/20 text-ink p-4 pl-10`}
            >
              <div className="absolute left-[16px] top-1/2 -translate-y-1/2 z-10 flex shrink-0 h-8 w-8 items-center justify-center rounded-full bg-ink text-accent font-display font-bold text-[15px]">
                {i + 1}
              </div>
              <div className="mt-1 flex items-start gap-3">
                <span className="shrink-0 rounded-full border border-ink/30 px-3 py-1 text-xs font-medium text-ink">
                  {w}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-ink tracking-tight">
                {n}
              </h3>
              <p className="text-[15px] leading-relaxed line-clamp-2 text-ink">
                {d}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------- Reviews grid (static, featured only, simple reveal) ------- */
export function ReviewsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const fiverr = PLATFORM_PROOF.find((p) => p.name === "Fiverr");
  // Featured reviews only; fall back to the first 6 when none are flagged.
  const featured = REVIEWS.filter((r) => r.featured);
  const shown = (featured.length ? featured : REVIEWS).slice(0, 6);

  // Simple reveal on enter only. Guarded by isCalm() so
  // prefers-reduced-motion users see static cards.
  useEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const node = gridRef.current;
    const ctx = gsap.context(() => {
      const cards = node.querySelectorAll<HTMLElement>("figure");
      if (cards.length)
        gsap.from(cards, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
        });
    }, gridRef);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  // Dot indicator: track which review card is most visible.
  useEffect(() => {
    if (!gridRef.current) return;
    const node = gridRef.current;
    const cards = node.querySelectorAll<HTMLElement>("figure");
    if (!cards.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(cards).indexOf(entry.target as HTMLElement);
            if (idx >= 0) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5, root: node },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      className={`${SECTION_THEME.testimonials.bg} py-14 md:py-28 overflow-hidden`}
    >
        <div className="wrap">
          <SectionHeader
            heading={REVIEWS_SECTION.heading}
            subtext={REVIEWS_SECTION.subtext}
            linkHref={fiverr?.profileUrl ?? "#"}
            linkLabel={REVIEWS_SECTION.linkLabel}
            target="_blank"
            rel="noopener noreferrer"
          />

          <div
            ref={gridRef}
            className="flex flex-nowrap gap-3 overflow-x-auto scroll-snap-x snap-mandatory -mb-1 pb-8 scrollbar-hide"
          >
          {shown.map((review, i) => {
            const isFirst = i === 0;
            const initials = review.author
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2);
            return (
              <figure
                key={review.quote}
                className={`relative overflow-hidden shrink-0 snap-start min-w-[85vw] rounded-4xl border ${isFirst ? "border-accent" : "border-white/10"} bg-panel text-white p-6 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20`}
              >
                <div
                  className="flex gap-1 text-xl text-accent"
                  role="img"
                  aria-label={`${review.rating} out of 5`}
                >
                  {Array.from({ length: review.rating }).map((_, si) => (
                    <StarIcon key={si} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="relative font-display font-bold text-[17px] leading-snug text-white flex-1">
                  {review.quote}
                </blockquote>
                <div className="mt-auto flex items-center gap-3">
                  {review.avatarUrl ? (
                    <Image
                      src={review.avatarUrl}
                      alt={review.author}
                      width={32}
                      height={32}
                      className="h-8 w-8 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-white font-medium text-[13px]">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0 flex flex-col">
                    <span className="block font-semibold text-[15px] text-white">
                      {review.author}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="block text-sm text-white">
                        {review.role}
                      </span>
                      {review.company && (
                        <span className="block text-sm text-white">
                          {review.company}
                        </span>
                      )}
                    </div>
                    {review.source && (
                      <span className="ml-auto block text-sm font-medium text-accent">
                        {review.source}
                      </span>
                    )}
                  </div>
                </div>
                {review.screenshotUrl && (
                  <Link
                    href={review.screenshotUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-white transition-colors hover:text-accent"
                  >
                    View review <ArrowIcon />
                  </Link>
                )}
              </figure>
            );
          })}
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          {shown.map((_, i) => (
            <button
              key={i}
              aria-label={`Review ${i + 1}`}
              aria-current={activeIndex === i ? "true" : undefined}
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                activeIndex === i ? "bg-accent" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

