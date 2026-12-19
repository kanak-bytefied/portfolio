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
import { SectionEyebrow } from "@/components/home/SectionEyebrow";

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
      className={`relative ${SECTION_THEME.process.bg} ${SECTION_THEME.process.fg} py-14 md:py-28 overflow-hidden`}
    >
      <div className="wrap">
        <SectionEyebrow
          index={PROCESS_SECTION.index}
          label={PROCESS_SECTION.eyebrow}
          theme="paper"
        />
        <h2 className="h2 split reveal">{PROCESS_SECTION.heading}</h2>
        <p className="mt-4 text-ink text-lg max-w-xl">
          {PROCESS_SECTION.subtext}
        </p>
        <div
          ref={gridRef}
          className="mt-8 relative grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6"
        >
          {/* Desktop: thin connector line aligned to the number circle centers */}
          <div className="hidden md:block absolute inset-x-0 top-8 h-px bg-ink/20" />
          {PROCESS_STEPS.map(([n, w, d], i) => (
            <article
              key={n}
              className="step relative flex flex-col gap-3 rounded-xl border border-ink/20 p-4 text-ink"
            >
              <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 md:flex md:flex-col md:items-start md:gap-3">
                <div className="col-start-1 row-start-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-accent font-display font-bold text-[15px] md:order-1">
                  {i + 1}
                </div>
                <span className="col-span-2 row-start-2 justify-self-start rounded-full border border-ink/30 px-3 py-1 text-xs font-medium text-ink md:order-2">
                  {w}
                </span>
                <h3 className="col-start-2 row-start-1 font-display font-bold text-lg text-ink tracking-tight md:order-3">
                  {n}
                </h3>
              </div>
              <p className="text-[15px] leading-relaxed text-ink">{d}</p>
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
            index={REVIEWS_SECTION.index}
            eyebrow={REVIEWS_SECTION.eyebrow}
            target="_blank"
            rel="noopener noreferrer"
          />

          <div
            ref={gridRef}
            className="flex flex-nowrap gap-3 overflow-x-auto snap-x snap-mandatory -mb-1 pb-8 scrollbar-hide md:mb-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:snap-none"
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
                className={`relative flex h-full w-[85vw] max-w-[340px] shrink-0 snap-start flex-col gap-4 rounded-4xl border p-6 text-white shadow-xl shadow-black/20 md:w-auto md:max-w-none md:shrink md:p-10 ${isFirst ? "border-accent" : "border-white/10"} bg-panel`}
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
                <blockquote className="relative flex-1 whitespace-normal break-words font-display font-bold text-[17px] leading-snug text-white">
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
        <div className="mt-2 flex justify-center gap-1.5 md:hidden">
          {shown.map((_, i) => (
            <button
              key={i}
              type="button"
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

