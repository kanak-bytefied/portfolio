"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY, TOOLBOX, VALUES } from "@/data/about";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- portrait card ---------------- */
export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        clipPath: "inset(100% 0 0 0)", duration: 1.6, delay: 1, ease: "expo.inOut",
      });
      gsap.from(".portrait-photo", {
        scale: 1.18, duration: 2.2, delay: 1, ease: "expo.out",
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <div id="portrait" ref={ref} className="hfade relative mx-auto w-full max-w-110">
      {/* offset lime plate behind the card */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] bg-lime" aria-hidden="true" />
      <figure className="group relative m-0 overflow-hidden rounded-[2.5rem] bg-panel ring-1 ring-white/10">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src="/images/suman.webp"
            alt="Suman, full stack developer and AI automation engineer"
            width={1024}
            height={1024}
            priority
            sizes="(min-width: 1024px) 28rem, 90vw"
            className="portrait-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" aria-hidden="true" />
          <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-lime animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-lime" />
            </span>
            Open for new projects
          </span>
          <span className="absolute top-5 right-5 font-display text-2xl text-lime" aria-hidden="true">✳</span>
          <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <p className="font-display font-extrabold text-2xl md:text-3xl tracking-[-.02em]">Suman</p>
            <p className="text-sm text-white/60 md:text-base">Full stack · AI automation</p>
          </figcaption>
        </div>
      </figure>
      <div className="absolute -right-4 -bottom-4 grid h-22 w-22 md:h-24 md:w-24 place-items-center rounded-full bg-violet text-center text-[11px] font-bold uppercase leading-tight text-white ring-4 ring-ink rotate-[8deg] md:-right-6 md:-bottom-6" aria-hidden="true">
        <span>
          <span className="block font-display text-lg leading-none">6+</span>
          yrs building
        </span>
      </div>
    </div>
  );
}

/* ---------------- journey timeline ---------------- */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      const roadEl = ref.current?.querySelector("#road");
      const lineEl = ref.current?.querySelector("#line");
      if (roadEl && lineEl) {
        gsap.fromTo(lineEl, { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: roadEl, start: "top 60%", end: "bottom 60%", scrub: true },
        });
      }
      gsap.utils.toArray<HTMLElement>(ref.current?.querySelectorAll(".stop") || []).forEach((s, i) => {
        const card = s.querySelector(".card");
        const dot = s.querySelector(".dot");
        if (card)
          gsap.from(card, {
            x: i % 2 ? 90 : -90, opacity: 0, rotate: i % 2 ? 4 : -4, duration: 1, ease: "expo.out",
            scrollTrigger: { trigger: s, start: "top 85%" },
          });
        if (dot)
          gsap.from(dot, {
            scale: 0, duration: 0.6, ease: "back.out(3)",
            scrollTrigger: { trigger: s, start: "top 85%" },
          });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div id="road" ref={ref} className="relative mt-16 max-w-4xl mx-auto">
      <div className="absolute top-0 bottom-0 left-4 md:left-1/2 w-1 -ml-0.5 bg-white/10" aria-hidden="true">
        <div id="line" className="w-full h-full bg-lime origin-top" />
      </div>
      {JOURNEY.map((j, i) => {
        const right = i % 2 === 1;
        return (
          <div
            key={j.year}
            className={`stop relative pl-14 md:pl-0 md:w-1/2 pb-14 ${right ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}
          >
            <span
              className={`dot absolute top-2 left-4 -ml-3 w-6 h-6 rounded-full bg-violet border-4 border-ink ${right ? "md:left-0" : "md:left-full"}`}
              aria-hidden="true"
            />
            <div className="card rounded-[1.75rem] bg-panel p-7">
              <div className="font-display font-extrabold text-5xl text-lime">{j.year}</div>
              <h3 className="font-display font-bold text-2xl mt-2">{j.title}</h3>
              <p className="mt-2 text-white/70">{j.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- toolbox gravity physics ---------------- */
type Body = { el: HTMLElement; w: number; h: number; x: number; y: number; vx: number; vy: number };

export function Toolbox() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [calmMode, setCalmMode] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raf = requestAnimationFrame(() => setCalmMode(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || calmMode) return;
    const els = Array.from(box.querySelectorAll<HTMLElement>(".skill"));
    let bodies: Body[] = [];
    let held: Body | null = null;
    let vis = false;
    let started = false;
    let raf = 0;

    const setup = () => {
      bodies = els.map((el, i) => ({
        el, w: el.offsetWidth, h: el.offsetHeight,
        x: (((i * 5) % els.length) / els.length) * Math.max(1, box.clientWidth - el.offsetWidth),
        y: -60 - i * 50,
        vx: (Math.random() - 0.5) * 4, vy: 0,
      }));
    };
    const step = () => {
      const W = box.clientWidth, H = box.clientHeight;
      bodies.forEach((b) => {
        if (b === held) return;
        b.vy += 0.45; b.x += b.vx; b.y += b.vy; b.vx *= 0.99;
        if (b.x < 0) { b.x = 0; b.vx *= -0.6; }
        if (b.x > W - b.w) { b.x = W - b.w; b.vx *= -0.6; }
        if (b.y > H - b.h) { b.y = H - b.h; b.vy *= -0.35; b.vx *= 0.92; }
      });
      for (let n = 0; n < 3; n++)
        for (let i = 0; i < bodies.length; i++)
          for (let j = i + 1; j < bodies.length; j++) {
            const A = bodies[i], C = bodies[j];
            const dx = C.x + C.w / 2 - (A.x + A.w / 2);
            const dy = C.y + C.h / 2 - (A.y + A.h / 2);
            const ox = (A.w + C.w) / 2 - Math.abs(dx);
            const oy = (A.h + C.h) / 2 - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              const k = ox < oy ? "x" : "y";
              const v = (k === "x" ? "vx" : "vy") as "vx" | "vy";
              const d = ((ox < oy ? ox * Math.sign(dx || 1) : oy * Math.sign(dy || 1)) / 2);
              if (A !== held) A[k] -= d;
              if (C !== held) C[k] += d;
              const m = (A[v] + C[v]) / 2;
              A[v] = m * 0.9; C[v] = m * 0.9;
            }
          }
      bodies.forEach((b) => {
        b.x = Math.max(0, Math.min(W - b.w, b.x));
        b.y = Math.min(H - b.h, b.y);
        b.el.style.transform = `translate(${b.x}px,${b.y}px)`;
      });
    };
    const loop = () => {
      if (vis) step();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !started) {
        started = true;
        document.fonts.ready.then(() => { setup(); loop(); });
      }
    }, { threshold: 0.3 });
    io.observe(box);

    const handlers = els.map((el, i) => {
      let px = 0, py = 0;
      const down = (e: PointerEvent) => {
        held = bodies[i] || null;
        if (!held) return;
        px = e.clientX; py = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = "5";
      };
      const move = (e: PointerEvent) => {
        if (!held || held !== bodies[i]) return;
        held.vx = e.clientX - px; held.vy = e.clientY - py;
        held.x += held.vx; held.y += held.vy;
        px = e.clientX; py = e.clientY;
      };
      const up = () => { held = null; el.style.zIndex = ""; };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      return { el, down, move, up };
    });
    const onResize = () => bodies.forEach((b) => { b.w = b.el.offsetWidth; b.h = b.el.offsetHeight; });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      handlers.forEach(({ el, down, move, up }) => {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      });
    };
  }, [calmMode]);

  const cls = ["bg-lime text-ink", "bg-violet text-white", "bg-paper text-ink"];
  if (calmMode) {
    return (
      <div id="box" className="relative mt-8 rounded-4xl bg-ink overflow-hidden flex flex-wrap gap-3 p-6 content-start">
        {TOOLBOX.map((t, i) => (
          <span key={t} className={`rounded-full px-6 py-3 font-semibold md:text-xl ${cls[i % 3]}`}>{t}</span>
        ))}
      </div>
    );
  }
  return (
    <div id="box" ref={boxRef} className="relative mt-8 h-104 rounded-4xl bg-ink overflow-hidden">
      {TOOLBOX.map((t, i) => (
        <span key={t} className={`skill rounded-full px-6 py-3 font-semibold md:text-xl ${cls[i % 3]}`}>{t}</span>
      ))}
    </div>
  );
}

/* ---------------- flip value cards ---------------- */
export function ValueCards() {
  const [pressed, setPressed] = useState<boolean[]>(VALUES.map(() => false));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      const valsEl = ref.current?.querySelector<HTMLDivElement>("#vals");
      const valEls = ref.current?.querySelectorAll<HTMLElement>(".val");
      if (valsEl && valEls && valEls.length) {
        gsap.from(Array.from(valEls), {
          y: 120, rotate: (i) => (i - 1.5) * 5, opacity: 0, duration: 1, ease: "back.out(1.4)", stagger: 0.1,
          scrollTrigger: { trigger: valsEl, start: "top 85%" },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div id="vals" ref={ref} className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {VALUES.map(([front, back], i) => (
        <button
          key={front}
          className="flip val text-left h-72"
          aria-pressed={pressed[i]}
          onClick={() => setPressed((p) => p.map((v, k) => (k === i ? !v : v)))}
        >
          <span className="h-full">
            <span className="rounded-4xl bg-panel p-7 flex items-end">
              <span className="font-display font-extrabold text-4xl">{front}</span>
            </span>
            <span className="back rounded-4xl bg-violet p-7 flex items-center text-xl font-semibold">{back}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
