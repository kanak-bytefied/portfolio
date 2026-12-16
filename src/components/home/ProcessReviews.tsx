"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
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
  const mounted = useRef(false);

  const colors = ["bg-paper text-ink", "bg-violet text-white", "bg-lime text-ink", "bg-panel text-white"];

  const next = () => setPage((p) => (p + 1) % totalPages);
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  // First reveal when the grid scrolls into view
  useEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>("figure"));
    if (!cards.length) return;
    const tween = gsap.from(cards, {
      y: 44, autoAlpha: 0, duration: 0.7, ease: "back.out(1.5)", stagger: 0.12,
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

  // Staggered entrance whenever the page changes
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (isCalm() || !gridRef.current) return;
    const cards = Array.from(gridRef.current.querySelectorAll<HTMLElement>("figure"));
    if (!cards.length) return;
    gsap.fromTo(cards, { y: 36, autoAlpha: 0, rotate: (i: number) => (i % 2 ? 2 : -2) }, {
      y: 0, autoAlpha: 1, rotate: 0, duration: 0.55, ease: "back.out(1.6)", stagger: 0.1,
      clearProps: "transform,opacity,visibility",
    });
  }, [page]);

  // Cursor tilt + spotlight on hover. Tilt writes `transform` inline while
  // the CSS lift/scale/rotate hover transitions keep their own properties,
  // so the two compose. Inline transition is set only during hover (and
  // cleared after leave) so GSAP's entrance/page-change transforms are
  // never transition-lagged.
  const onCardMove = (e: ReactPointerEvent<HTMLElement>, light: boolean) => {
    if (isCalm() || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transition = "transform .12s ease-out";
    el.style.transform = `perspective(800px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg)`;
    const spot = el.querySelector<HTMLElement>("[data-spot]");
    if (spot) {
      spot.style.background = `radial-gradient(240px circle at ${Math.round(e.clientX - r.left)}px ${Math.round(e.clientY - r.top)}px, ${light ? "rgba(13,19,33,.10)" : "rgba(255,255,255,.18)"}, transparent 65%)`;
    }
  };
  const onCardLeave = (e: ReactPointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
    el.style.transform = "";
    window.setTimeout(() => { el.style.transition = ""; }, 650);
  };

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
              onPointerMove={(e) => onCardMove(e, i % 4 === 0 || i % 4 === 2)}
              onPointerLeave={onCardLeave}
              className={`group relative overflow-hidden rounded-4xl border border-white/10 p-8 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20 transition-[translate,rotate,scale,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:rotate-0 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/40 will-change-transform ${i % 2 ? "rotate-1" : "-rotate-1"} ${colors[i % colors.length]}`}
            >
              <span data-spot aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-4xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span aria-hidden="true" className="absolute -top-3 right-5 font-display text-8xl leading-none opacity-15 select-none transition-all duration-300 group-hover:opacity-30 group-hover:-rotate-6">&ldquo;</span>
              <div className="relative tracking-[.2em] text-xl origin-left transition-transform duration-300 group-hover:scale-110" aria-label="5 out of 5">★★★★★</div>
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
