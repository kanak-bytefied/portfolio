"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS, REVIEWS } from "@/data/home";
import { isCalm } from "@/lib/scroll";
import { Magnetic } from "@/components/motion/FloatArt";

gsap.registerPlugin(ScrollTrigger);

// Layout effect on the client, plain effect during SSR (avoids the
// useLayoutEffect server warning; page-change tweens run pre-paint).
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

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

/* ---------------- Reviews grid (3 per page, animated + hover) ---------------- */
export function ReviewsGrid() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(REVIEWS.length / perPage));
  const current = REVIEWS.slice(page * perPage, (page + 1) * perPage);

  const gridRef = useRef<HTMLDivElement>(null);
  const dirRef = useRef(1);
  const prevDisplayedRef = useRef(0);
  const pageRef = useRef(0); // latest requested page (collapses rapid clicks)
  const animatingRef = useRef(false);

  const colors = [
    "bg-paper text-ink",
    "bg-violet text-white",
    "bg-lime text-ink",
    "bg-panel text-white",
  ];

  // Two-phase page change: current cards glide out in the opposite
  // direction, then the new page settles in from the heading side.
  // Exit keeps the grid height (opacity only), so nothing jumps.
  const goTo = (target: number, dir: 1 | -1) => {
    if (target === pageRef.current) return;
    pageRef.current = target;
    dirRef.current = dir;
    if (isCalm()) {
      setPage(target);
      return;
    }
    if (animatingRef.current || !gridRef.current) return; // exit onComplete reads latest pageRef
    const cards = gridRef.current.querySelectorAll<HTMLElement>("figure");
    if (!cards.length) {
      setPage(target);
      return;
    }
    animatingRef.current = true;
    gsap.to(cards, {
      x: -dir * 56,
      y: 10,
      autoAlpha: 0,
      filter: "blur(4px)",
      duration: 0.38,
      ease: "power2.in",
      stagger: 0.06,
      overwrite: true,
      onComplete: () => setPage(pageRef.current),
    });
  };

  const next = () => goTo((pageRef.current + 1) % totalPages, 1);
  const prev = () => goTo((pageRef.current - 1 + totalPages) % totalPages, -1);

  // Entrance: first page rises in once when the grid scrolls into view.
  // Layout effect + gsap.from immediateRender applies start values
  // pre-paint, so there is no flash of the final position.
  useIsoLayoutEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>("figure");
    if (!cards.length) return;
    const tween = gsap.from(cards, {
      y: 56,
      autoAlpha: 0,
      filter: "blur(6px)",
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.12,
      clearProps: "transform,opacity,visibility,filter",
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

  // Enter phase of the page change (runs pre-paint after the swap).
  useIsoLayoutEffect(() => {
    if (page === prevDisplayedRef.current) return;
    prevDisplayedRef.current = page;
    if (isCalm() || !gridRef.current) {
      animatingRef.current = false;
      return;
    }
    const cards = gridRef.current.querySelectorAll<HTMLElement>("figure");
    if (!cards.length) {
      animatingRef.current = false;
      return;
    }
    gsap.fromTo(
      cards,
      { x: dirRef.current * 72, y: 18, autoAlpha: 0, filter: "blur(6px)" },
      {
        x: 0,
        y: 0,
        autoAlpha: 1,
        filter: "blur(0px)",
        duration: 0.95,
        ease: "expo.out",
        stagger: 0.1,
        overwrite: true,
        clearProps: "transform,opacity,visibility,filter",
        onComplete: () => {
          animatingRef.current = false;
        },
      },
    );
  }, [page]);

  // Hover is pure CSS (below): lift, straighten, slight scale, deeper
  // shadow. GSAP tweens clear their inline transform/filter on complete,
  // so they never fight the CSS transitions. All properties share one
  // 500ms expo-out transition so they move together smoothly.

  return (
    <section id="reviews" className="py-24 md:py-40 overflow-hidden">
      <div className="wrap">
        <div className="mb-14">
          <h2 className="h2 split reveal">What clients say after launch</h2>
          <p className="mt-4 text-white/60 text-lg max-w-md">
            Real client reviews after launch — browse them three at a time
            below.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          aria-live="polite"
        >
          {current.map(([quote, author], i) => (
            <figure
              key={`${i}-${page}`}
              className={`group relative overflow-hidden rounded-4xl border border-white/10 p-8 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20 will-change-transform transition-[translate,rotate,scale,box-shadow,filter,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/40 hover:border-white/40 hover:brightness-105 ${i % 2 ? "rotate-1" : "-rotate-1"} ${colors[i % colors.length]}`}
            >
              <span
                aria-hidden="true"
                className="absolute -top-3 right-5 font-display text-8xl leading-none opacity-15 select-none transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:opacity-30 group-hover:scale-110 group-hover:-rotate-6"
              >
                &ldquo;
              </span>
              <div
                className="relative flex gap-1 text-xl"
                role="img"
                aria-label="5 out of 5"
              >
                {Array.from({ length: 5 }).map((_, si) => (
                  <span
                    key={si}
                    aria-hidden="true"
                    style={{ transitionDelay: `${si * 45}ms` }}
                    className="inline-block transition-transform duration-300 ease-out group-hover:scale-125"
                  >
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="relative font-display font-bold text-xl md:text-2xl leading-snug flex-1">
                {quote}
              </blockquote>
              <figcaption className="relative opacity-70 text-sm">
                {author}
              </figcaption>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.75 w-10 bg-current opacity-25 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:w-full group-hover:opacity-60"
              />
            </figure>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <Magnetic>
            <button
              onClick={prev}
              disabled={totalPages <= 1}
              className="w-14 h-14 rounded-full border border-white/25 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:-translate-x-0.5 active:scale-95"
              aria-label="Previous reviews"
            >
              ←
            </button>
          </Magnetic>
          <div className="flex items-center gap-2" aria-label="Review pages">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > pageRef.current ? 1 : -1)}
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
              className="w-14 h-14 rounded-full bg-lime text-ink disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-all duration-300 hover:brightness-110 hover:translate-x-0.5 active:scale-95"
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
