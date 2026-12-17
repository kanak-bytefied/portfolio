"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PROCESS_SECTION,
  PROCESS_STEPS,
  REVIEWS,
  REVIEWS_SECTION,
} from "@/data/home";
import { isCalm } from "@/lib/scroll";
import { SECTION_THEME } from "@/components/home/sectionTheme";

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
      <div className="wrap py-20 md:py-28">
        <h2 className="h2 split reveal">{PROCESS_SECTION.heading}</h2>
        <p className="mt-4 text-ink text-lg max-w-xl">
          {PROCESS_SECTION.subtext}
        </p>
        <div
          ref={gridRef}
          className="mt-8 relative grid grid-cols-1 md:grid-cols-5 gap-4"
        >
          {/* Desktop: thin connector line behind the row of cards */}
          <div className="hidden md:block absolute inset-x-0 top-1/2 h-[1px] bg-ink/20 -z-10" />
          {/* Mobile: connector line on the left */}
          <div className="block md:hidden absolute left-[24px] inset-y-0 w-[1px] bg-ink/20 -z-10" />
          {PROCESS_STEPS.map(([n, w, d], i) => (
            <article
              key={n}
              className="step relative flex flex-col gap-3 rounded-xl border border-ink/20 bg-white text-ink p-6"
            >
              <div className="relative z-10 flex shrink-0 h-10 w-10 items-center justify-center rounded-full bg-ink text-lime font-display font-bold text-lg">
                {i + 1}
              </div>
              <div className="mt-2 flex items-start gap-3">
                <span className="shrink-0 rounded-full border border-ink/30 px-3 py-1 text-sm font-medium text-ink">
                  {w}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-ink tracking-tight">
                {n}
              </h3>
              <p className="text-base leading-relaxed text-ink">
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
  // Featured reviews only; fall back to the first 6 when none are flagged.
  const featured = REVIEWS.filter((r) => r.featured);
  const shown = (featured.length ? featured : REVIEWS).slice(0, 6);

  // Uniform dark cards; the first card is highlighted with a lime ring.
  const highlighted = (i: number) => i === 0;

  // Simple reveal on enter only. Guarded by isCalm() so
  // prefers-reduced-motion users see static cards.
  useEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>("figure");
    if (!cards.length) return;
    const tween = gsap.from(cards, {
      y: 24,
      autoAlpha: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.08,
      clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: gridRef.current, start: "top 85%", once: true },
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="reviews"
      className={`${SECTION_THEME.testimonials.bg} py-20 md:py-28 overflow-hidden`}
    >
      <div className="wrap">
        <div className="mb-14">
          <h2 className="h2 split reveal">{REVIEWS_SECTION.heading}</h2>
          <p className="mt-4 text-white/60 text-lg max-w-md">
            {REVIEWS_SECTION.intro}
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {shown.map((review, i) => (
            <figure
              key={review.quote}
              className={`relative overflow-hidden rounded-4xl border border-white/10 bg-panel text-white p-8 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20 ${highlighted(i) ? "ring-2 ring-lime" : ""}`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 right-5 font-display text-8xl leading-none opacity-15 select-none"
              >
                &ldquo;
              </span>
              <div
                className={`relative flex gap-1 text-xl ${highlighted(i) ? "text-lime" : ""}`}
                role="img"
                aria-label={`${review.rating} out of 5`}
              >
                {Array.from({ length: review.rating }).map((_, si) => (
                  <span key={si} aria-hidden="true">
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="relative font-display font-bold text-xl md:text-2xl leading-snug flex-1">
                {review.quote}
              </blockquote>
              {review.screenshotUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={review.screenshotUrl}
                  alt={`Review screenshot${
                    review.company ? ` from ${review.company}` : ""
                  }`}
                  loading="lazy"
                  className="relative w-full rounded-2xl"
                />
              )}
              <figcaption className="relative">
                <span className="block font-semibold">{review.author}</span>
                <span className="block opacity-70 text-sm">{review.role}</span>
                {review.company && (
                  <span className="block opacity-70 text-sm">
                    {review.company}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
