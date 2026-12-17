"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS, REVIEWS, REVIEWS_SECTION } from "@/data/home";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- Pinned horizontal process (desktop) ---------------- */
export function ProcessPin() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCalm() || !section.current || !track.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width:768px)", () => {
        const dist = () =>
          Math.max(
            0,
            (track.current?.scrollWidth || 0) -
              document.documentElement.clientWidth,
          );
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => `+=${dist()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(track.current, { x: () => -dist(), ease: "none" }, 0)
          .fromTo(bar.current, { scaleX: 0.1 }, { scaleX: 1, ease: "none" }, 0);
      });
      mm.add("(max-width:767px)", () => {
        gsap.utils.toArray<HTMLElement>(".step").forEach((s) => {
          gsap.from(s, {
            y: 70,
            opacity: 0,
            duration: 0.8,
            scrollTrigger: { trigger: s, start: "top 85%" },
          });
        });
        if (bar.current) gsap.set(bar.current, { scaleX: 1 });
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={section}
      className="relative bg-violet rounded-4xl md:rounded-[3rem] overflow-hidden"
    >
      <div id="pin" className="min-h-svh flex flex-col justify-center py-24">
        <div className="wrap w-full">
          <h2 className="h2 split reveal">How I build</h2>
          <div className="mt-6 h-1 bg-white/20 rounded">
            <div
              id="pbar"
              ref={bar}
              className="h-full bg-lime rounded origin-left"
            />
          </div>
        </div>
        <div
          id="track"
          ref={track}
          className="mt-10 flex flex-col md:flex-row gap-5 px-5 md:px-10 md:w-max"
        >
          {PROCESS_STEPS.map(([n, w, d], i) => (
            <div
              key={n}
              className={`step shrink-0 md:w-104 md:h-88 rounded-4xl p-8 flex flex-col justify-between gap-8 ${i % 2 ? "bg-ink text-white" : "bg-paper text-ink"}`}
            >
              <div className="flex justify-between items-start">
                <span
                  className={`font-display font-extrabold text-7xl ${i % 2 ? "text-lime" : "text-violet"}`}
                >
                  {i + 1}
                </span>
                <span className="rounded-full border border-current px-4 py-1 text-sm">
                  {w}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-3xl">{n}</h3>
                <p className="mt-3 opacity-70">{d}</p>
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

  const colors = [
    "bg-paper text-ink",
    "bg-violet text-white",
    "bg-lime text-ink",
    "bg-panel text-white",
  ];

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
    <section id="reviews" className="py-24 md:py-40 overflow-hidden">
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
              className={`relative overflow-hidden rounded-4xl border border-white/10 p-8 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20 ${colors[i % colors.length]}`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 right-5 font-display text-8xl leading-none opacity-15 select-none"
              >
                &ldquo;
              </span>
              <div
                className="relative flex gap-1 text-xl"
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
