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

/* ---------------- Draggable reviews deck ---------------- */
export function ReviewsDeck() {
  const [order, setOrder] = useState([0, 1, 2]);
  const busy = useRef(false);
  const dragRef = useRef<{ x0: number; dx: number; el: HTMLElement | null }>({ x0: 0, dx: 0, el: null });

  const fling = (dir: number) => {
    if (busy.current) return;
    busy.current = true;
    const el = dragRef.current.el;
    if (el) {
      el.style.transition = "transform .45s ease-in,opacity .45s";
      el.style.transform = `translateX(${dir * 130}%) rotate(${dir * 24}deg)`;
      el.style.opacity = "0";
    }
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      busy.current = false;
    }, 420);
  };

  const prev = () => {
    if (busy.current) return;
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };

  const onDown = (e: React.PointerEvent<HTMLElement>) => {
    dragRef.current = { x0: e.clientX, dx: 0, el: e.currentTarget };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.transition = "none";
  };
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d.el) return;
    d.dx = e.clientX - d.x0;
    e.currentTarget.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 18}deg)`;
  };
  const onUp = () => {
    const d = dragRef.current;
    const el = d.el;
    if (!el) return;
    if (Math.abs(d.dx) > 90) fling(Math.sign(d.dx));
    else {
      el.style.transition = "transform .5s cubic-bezier(.2,1.6,.4,1)";
      el.style.transform = "";
    }
    dragRef.current = { x0: 0, dx: 0, el: null };
  };

  const colors = ["bg-paper text-ink", "bg-violet text-white", "bg-lime text-ink"];

  return (
    <div className="wrap grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="h2 split reveal">What clients say after launch</h2>
        <p className="mt-6 text-white/60 text-lg max-w-md">Drag the top card away, or use the buttons.</p>
        <p className="mt-4 inline-block rounded-xl border border-dashed border-lime/60 text-lime text-sm px-4 py-2">
          Sample text. Replace with real client reviews before publishing.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Magnetic>
            <button id="rprev" onClick={prev} className="mag w-14 h-14 rounded-full border border-white/25" aria-label="Previous review">←</button>
          </Magnetic>
          <Magnetic>
            <button id="rnext" onClick={() => fling(1)} className="mag w-14 h-14 rounded-full bg-lime text-ink" aria-label="Next review">→</button>
          </Magnetic>
          <span id="rnum" className="ml-3 text-white/60 tabular-nums">{order[0] + 1} of {REVIEWS.length}</span>
        </div>
      </div>
      <div id="deck" className="relative h-[420px] w-full max-w-md mx-auto" aria-live="polite">
        {[...order].reverse().map((r, ri) => {
          const depth = order.length - 1 - ri;
          const isTop = depth === 0;
          return (
            <figure
              key={`${r}-${order.join("-")}`}
              ref={isTop ? (el) => { if (el) dragRef.current.el = el; } : undefined}
              className={`rcard rounded-[2rem] p-8 md:p-10 flex flex-col justify-between shadow-2xl ${colors[r]}`}
              style={{
                transform: `translateY(${depth * 18}px) scale(${1 - depth * 0.05}) rotate(${depth * 3}deg)`,
                transition: "transform .45s cubic-bezier(.2,.8,.2,1),opacity .4s",
                zIndex: ri + 1,
              }}
              aria-hidden={!isTop}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
            >
              <div className="tracking-[.2em] text-xl" aria-label="5 out of 5">★★★★★</div>
              <blockquote className="font-display font-bold text-2xl md:text-3xl leading-snug">{REVIEWS[r][0]}</blockquote>
              <figcaption className="opacity-70">{REVIEWS[r][1]}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
