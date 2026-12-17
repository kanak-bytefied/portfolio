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
        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-4"
        >
          {PROCESS_STEPS.map(([n, w, d], i) => (
              <div
                key={n}
                className="step rounded-4xl bg-white text-ink border border-ink/15 p-6 flex flex-col gap-5"
              >
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <span className="font-display font-extrabold text-5xl lg:text-6xl text-lime">
                    {i + 1}
                  </span>
                  <span className="rounded-full border border-current px-3 py-1 text-sm">
                    {w}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl lg:text-3xl">{n}</h3>
                  <p className="mt-3 text-ink">{d}</p>
                </div>
              </div>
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
