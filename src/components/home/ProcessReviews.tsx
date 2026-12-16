"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS, REVIEWS } from "@/data/home";
import { isCalm } from "@/lib/scroll";
import { Magnetic } from "@/components/motion/FloatArt";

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
        const dist = () => Math.max(0, (track.current?.scrollWidth || 0) - document.documentElement.clientWidth);
        gsap.timeline({
          scrollTrigger: {
            trigger: section.current, start: "top top",
            end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true,
          },
        })
          .to(track.current, { x: () => -dist(), ease: "none" }, 0)
          .fromTo(bar.current, { scaleX: 0.1 }, { scaleX: 1, ease: "none" }, 0);
      });
      mm.add("(max-width:767px)", () => {
        gsap.utils.toArray<HTMLElement>(".step").forEach((s) => {
          gsap.from(s, { y: 70, opacity: 0, duration: 0.8, scrollTrigger: { trigger: s, start: "top 85%" } });
        });
        if (bar.current) gsap.set(bar.current, { scaleX: 1 });
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={section} className="relative bg-violet rounded-4xl md:rounded-[3rem] overflow-hidden">
      <div id="pin" className="min-h-svh flex flex-col justify-center py-24">
        <div className="wrap w-full">
          <h2 className="h2 split reveal">How I build</h2>
          <div className="mt-6 h-1 bg-white/20 rounded">
            <div id="pbar" ref={bar} className="h-full bg-lime rounded origin-left" />
          </div>
        </div>
        <div id="track" ref={track} className="mt-10 flex flex-col md:flex-row gap-5 px-5 md:px-10 md:w-max">
          {PROCESS_STEPS.map(([n, w, d], i) => (
            <div
              key={n}
              className={`step shrink-0 md:w-104 md:h-88 rounded-4xl p-8 flex flex-col justify-between gap-8 ${i % 2 ? "bg-ink text-white" : "bg-paper text-ink"}`}
            >
              <div className="flex justify-between items-start">
                <span className={`font-display font-extrabold text-7xl ${i % 2 ? "text-lime" : "text-violet"}`}>{i + 1}</span>
                <span className="rounded-full border border-current px-4 py-1 text-sm">{w}</span>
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

/* ---------------- Reviews grid (3 per page, animated + hover) ---------------- */
export function ReviewsGrid() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(REVIEWS.length / perPage));
  const current = REVIEWS.slice(page * perPage, (page + 1) * perPage);

  const gridRef = useRef<HTMLDivElement>(null);

  const colors = ["bg-paper text-ink", "bg-violet text-white", "bg-lime text-ink", "bg-panel text-white"];

  const next = () => setPage((p) => (p + 1) % totalPages);
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  // First reveal when the grid scrolls into view
  useEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>("figure"));
    if (!cards.length) return;
    // Transform-only settle (no opacity fade): cards are always fully
    // visible, they just unfurl from a y-offset + extra tilt into their
    // resting ±1deg. Long expo.out tail = smooth deceleration, no bounce.
    const tween = gsap.from(cards, {
      y: 72, rotate: (i: number) => (i % 2 ? 3.5 : -3.5),
      duration: 1.05, ease: "expo.out", stagger: 0.12,
      clearProps: "transform",
      scrollTrigger: { trigger: gridRef.current, start: "top 82%", once: true },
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

  // No page-change animation on purpose: cards swap instantly on
  // next/prev/dot clicks instead of hiding and reappearing.

  // Hover is pure CSS (below): all properties share one 500ms expo-out
  // transition, so lift/tilt/scale/shadow move together smoothly with no
  // JS-driven transform fighting the transition timing.

  return (
    <section id="reviews" className="py-24 md:py-40 overflow-hidden">
      <div className="wrap">
        <div className="mb-14">
          <h2 className="h2 split reveal">What clients say after launch</h2>
          <p className="mt-4 text-white/60 text-lg max-w-md">
            Real client reviews after launch — browse them three at a time below.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6" aria-live="polite">
          {current.map(([quote, author], i) => (
            <figure
              key={`${i}-${page}`}
              className={`group relative overflow-hidden rounded-4xl border border-white/10 p-8 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20 transition-[translate,rotate,scale,box-shadow,filter] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2.5 hover:rotate-0 hover:scale-[1.03] hover:shadow-2xl hover:shadow-black/40 hover:border-white/40 hover:brightness-105 will-change-transform ${i % 2 ? "rotate-1" : "-rotate-1"} ${colors[i % colors.length]}`}
            >
              <span aria-hidden="true" className="absolute -top-3 right-5 font-display text-8xl leading-none opacity-15 select-none transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:opacity-30 group-hover:-rotate-6">&ldquo;</span>
              <div className="relative flex gap-1 text-xl" role="img" aria-label="5 out of 5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <span
                    key={si}
                    aria-hidden="true"
                    className="inline-block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1"
                    style={{ transitionDelay: `${si * 45}ms` }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="relative font-display font-bold text-xl md:text-2xl leading-snug flex-1">{quote}</blockquote>
              <figcaption className="relative opacity-70 text-sm">{author}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <Magnetic>
            <button
              onClick={prev}
              disabled={totalPages <= 1}
              className="w-14 h-14 rounded-full border border-white/25 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center"
              aria-label="Previous reviews"
            >
              ←
            </button>
          </Magnetic>
          <div className="flex items-center gap-2" aria-label="Review pages">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Show reviews page ${i + 1}`}
                aria-current={i === page}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-lime" : "w-2.5 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
          </div>
          <Magnetic>
            <button
              onClick={next}
              disabled={totalPages <= 1}
              className="w-14 h-14 rounded-full bg-lime text-ink disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center"
              aria-label="Next reviews"
            >
              →
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
