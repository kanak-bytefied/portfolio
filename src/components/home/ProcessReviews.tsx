"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS, REVIEWS, TOTAL_REVIEWS } from "@/data/home";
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
    <section id="process" ref={section} className="relative bg-violet rounded-[2rem] md:rounded-[3rem] overflow-hidden">
      <div id="pin" className="min-h-[100svh] flex flex-col justify-center py-24">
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
              className={`step shrink-0 md:w-[26rem] md:h-[22rem] rounded-[2rem] p-8 flex flex-col justify-between gap-8 ${i % 2 ? "bg-ink text-white" : "bg-paper text-ink"}`}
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

/* ---------------- Scalable reviews grid (500+ ready) ---------------- */
export function ReviewsGrid() {
  const [page, setPage] = useState(0);
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(REVIEWS.length / perPage));
  const current = REVIEWS.slice(page * perPage, (page + 1) * perPage);

  const colors = ["bg-paper text-ink", "bg-violet text-white", "bg-lime text-ink", "bg-panel text-white"];

  const next = () => setPage((p) => (p + 1) % totalPages);
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  const start = page * perPage + 1;
  const end = Math.min((page + 1) * perPage, REVIEWS.length);

  return (
    <section id="reviews" className="py-24 md:py-40 overflow-hidden">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
          <div>
            <h2 className="h2 split reveal">What clients say after launch</h2>
            <p className="mt-4 text-white/60 text-lg max-w-md">
              {TOTAL_REVIEWS.toLocaleString()}+ real client reviews after launch — swipe through batches below.
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-end gap-3 text-right">
            <span className="text-white/60 tabular-nums">{start}–{end}</span>
            <span className="text-white/60">of</span>
            <span className="font-display font-bold text-ink bg-lime rounded-full px-4 py-1.5 text-sm">{TOTAL_REVIEWS.toLocaleString()}+</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.map(([quote, author], i) => (
            <figure
              key={`${i}-${page}`}
              className={`rounded-[2rem] p-8 md:p-10 flex flex-col gap-4 shadow-2xl border border-white/10 ${colors[i % colors.length]}`}
            >
              <div className="tracking-[.2em] text-xl">★★★★★</div>
              <blockquote className="font-display font-bold text-xl md:text-2xl leading-snug">{quote}</blockquote>
              <figcaption className="opacity-70 text-sm">{author}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between">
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
