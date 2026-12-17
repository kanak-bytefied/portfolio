"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY, TOOLBOX, VALUES } from "@/data/about";
import { isCalm } from "@/lib/scroll";
import { CrossIcon } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- portrait card ---------------- */
export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.6,
        delay: 1,
        ease: "expo.inOut",
      });
      gsap.from(".portrait-photo", {
        scale: 1.18,
        duration: 2.2,
        delay: 1,
        ease: "expo.out",
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <div
      id="portrait"
      ref={ref}
      className="hfade relative mx-auto w-full max-w-110"
    >
      {/* offset lime plate behind the card */}
      <div
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] bg-accent"
        aria-hidden="true"
      />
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
          <div
            className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            Open for new projects
          </span>
          <span
            className="absolute top-5 right-5 font-display text-2xl text-accent"
            aria-hidden="true"
          >
            <CrossIcon className="h-5 w-5 text-accent" />
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <p className="font-display font-extrabold text-2xl md:text-3xl tracking-[-.02em]">
              Suman
            </p>
            <p className="text-sm text-white/60 md:text-base">
              Full stack · AI automation
            </p>
          </figcaption>
        </div>
      </figure>
      <div
        className="absolute -right-4 -bottom-4 grid h-22 w-22 md:h-24 md:w-24 place-items-center rounded-full bg-accent-soft text-center text-[11px] font-bold uppercase leading-tight text-white ring-4 ring-ink rotate-[8deg] md:-right-6 md:-bottom-6"
        aria-hidden="true"
      >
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
      const roadEl = ref.current;
      const lineEl = ref.current?.querySelector("#line");
      const headEl = ref.current?.querySelector("#roadhead");
      if (roadEl && lineEl) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: roadEl,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(lineEl, { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0);
        if (headEl)
          tl.fromTo(
            headEl,
            { y: 0 },
            { y: () => roadEl.offsetHeight, ease: "none" },
            0,
          );
      }
      gsap.utils
        .toArray<HTMLElement>(ref.current?.querySelectorAll(".stop") || [])
        .forEach((s, i) => {
          const card = s.querySelector(".card");
          const dot = s.querySelector(".journey-dot");
          const link = s.querySelector(".stop-link");
          const trigger = { trigger: s, start: "top 80%" };
          if (link)
            gsap.from(link, {
              scaleX: 0,
              duration: 0.8,
              ease: "expo.out",
              scrollTrigger: trigger,
            });
          if (card)
            gsap.from(card, {
              x: i % 2 ? 80 : -80,
              y: 24,
              opacity: 0,
              rotate: i % 2 ? 2 : -2,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: trigger,
            });
          if (dot)
            gsap.from(dot, {
              scale: 0,
              duration: 0.6,
              ease: "back.out(3)",
              scrollTrigger: trigger,
            });
          // Highlight the stop whose card is crossing the viewport centre.
          ScrollTrigger.create({
            trigger: s,
            start: "top 70%",
            end: "bottom 35%",
            toggleClass: { targets: s, className: "is-live" },
          });
        });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div id="road" ref={ref} className="relative mt-16 max-w-5xl mx-auto">
      {/* rail: full track, lime progress and a travelling head */}
      <div
        className="absolute top-0 bottom-0 left-5 md:left-1/2 w-px -ml-px bg-white/10"
        aria-hidden="true"
      >
        <div
          id="line"
          className="h-full w-full origin-top bg-accent shadow-[0_0_14px_rgba(255,122,26,.45)]"
        />
        <span
          id="roadhead"
          className="absolute top-0 left-0 -mt-1.5 -ml-1.5 h-3 w-3 rounded-full bg-accent motion-reduce:hidden shadow-[0_0_0_4px_rgba(255,122,26,.12),0_0_18px_rgba(255,122,26,.75)]"
        />
      </div>
      {JOURNEY.map((j, i) => {
        const right = i % 2 === 1;
        return (
          <div
            key={j.year}
            className={`stop relative pl-16 md:w-1/2 pb-12 md:pb-16 md:pl-0 ${right ? "md:ml-auto md:pl-16" : "md:pr-16"}`}
          >
            <span
              className={`stop-link absolute top-10.5 left-5 h-px w-11 origin-left bg-linear-to-r from-accent/70 to-transparent md:w-16 ${right ? "md:left-0 md:origin-left" : "md:right-0 md:left-auto md:origin-right md:bg-linear-to-l"}`}
              aria-hidden="true"
            />
            <span
              className={`journey-dot absolute top-8 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-white/20 bg-ink ${right ? "left-5 md:left-0" : "left-5 md:left-auto md:right-0 md:translate-x-1/2"}`}
              aria-hidden="true"
            >
              <i className="block h-2 w-2 rounded-full bg-accent-soft" />
            </span>
            <article className="card group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel p-6 transition-colors duration-500 hover:border-accent/25 md:p-7">
              <span
                className="topline absolute inset-x-0 top-0 h-px bg-linear-to-r from-accent/70 via-accent/15 to-transparent"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-accent-soft/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-white/35">
                  Stop {String(i + 1).padStart(2, "0")}
                </p>
                <p className="journey-year mt-3 text-5xl leading-none text-accent md:text-6xl">
                  {j.year}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold md:text-2xl">
                  {j.title}
                </h3>
                <p className="mt-2 text-white/65">{j.text}</p>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- toolbox gravity physics ---------------- */
type Body = {
  el: HTMLElement;
  w: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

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
        el,
        w: el.offsetWidth,
        h: el.offsetHeight,
        x:
          (((i * 5) % els.length) / els.length) *
          Math.max(1, box.clientWidth - el.offsetWidth),
        y: -60 - i * 50,
        vx: (Math.random() - 0.5) * 4,
        vy: 0,
      }));
    };
    const step = () => {
      const W = box.clientWidth,
        H = box.clientHeight;
      bodies.forEach((b) => {
        if (b === held) return;
        b.vy += 0.45;
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.99;
        if (b.x < 0) {
          b.x = 0;
          b.vx *= -0.6;
        }
        if (b.x > W - b.w) {
          b.x = W - b.w;
          b.vx *= -0.6;
        }
        if (b.y > H - b.h) {
          b.y = H - b.h;
          b.vy *= -0.35;
          b.vx *= 0.92;
        }
      });
      for (let n = 0; n < 3; n++)
        for (let i = 0; i < bodies.length; i++)
          for (let j = i + 1; j < bodies.length; j++) {
            const A = bodies[i],
              C = bodies[j];
            const dx = C.x + C.w / 2 - (A.x + A.w / 2);
            const dy = C.y + C.h / 2 - (A.y + A.h / 2);
            const ox = (A.w + C.w) / 2 - Math.abs(dx);
            const oy = (A.h + C.h) / 2 - Math.abs(dy);
            if (ox > 0 && oy > 0) {
              const k = ox < oy ? "x" : "y";
              const v = (k === "x" ? "vx" : "vy") as "vx" | "vy";
              const d =
                (ox < oy ? ox * Math.sign(dx || 1) : oy * Math.sign(dy || 1)) /
                2;
              if (A !== held) A[k] -= d;
              if (C !== held) C[k] += d;
              const m = (A[v] + C[v]) / 2;
              A[v] = m * 0.9;
              C[v] = m * 0.9;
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
    const io = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
        if (vis && !started) {
          started = true;
          document.fonts.ready.then(() => {
            setup();
            loop();
          });
        }
      },
      { threshold: 0.3 },
    );
    io.observe(box);

    const handlers = els.map((el, i) => {
      let px = 0,
        py = 0;
      const down = (e: PointerEvent) => {
        held = bodies[i] || null;
        if (!held) return;
        px = e.clientX;
        py = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = "5";
      };
      const move = (e: PointerEvent) => {
        if (!held || held !== bodies[i]) return;
        held.vx = e.clientX - px;
        held.vy = e.clientY - py;
        held.x += held.vx;
        held.y += held.vy;
        px = e.clientX;
        py = e.clientY;
      };
      const up = () => {
        held = null;
        el.style.zIndex = "";
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      return { el, down, move, up };
    });
    const onResize = () =>
      bodies.forEach((b) => {
        b.w = b.el.offsetWidth;
        b.h = b.el.offsetHeight;
      });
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

  const cls = ["bg-accent text-ink", "bg-accent-soft text-ink", "bg-paper text-ink"];
  if (calmMode) {
    return (
      <div
        id="box"
        className="relative mt-8 rounded-4xl bg-ink overflow-hidden flex flex-wrap gap-3 p-6 content-start"
      >
        {TOOLBOX.map((t, i) => (
          <span
            key={t}
            className={`rounded-full px-6 py-3 font-semibold md:text-xl ${cls[i % 3]}`}
          >
            {t}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div
      id="box"
      ref={boxRef}
      className="relative mt-8 h-104 rounded-4xl bg-ink overflow-hidden"
    >
      {TOOLBOX.map((t, i) => (
        <span
          key={t}
          className={`skill rounded-full px-6 py-3 font-semibold md:text-xl ${cls[i % 3]}`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* ---------------- working principles ---------------- */
export function Principles() {
  const [open, setOpen] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      const rows = ref.current?.querySelectorAll<HTMLElement>(".val");
      if (rows?.length)
        gsap.from(Array.from(rows), {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref}>
      <div className="flex items-center justify-between border-b border-white/10 pb-4 text-[10px] font-semibold uppercase tracking-[.3em] text-white/35">
        <span>The rules</span>
        <span>{String(VALUES.length).padStart(2, "0")} principles</span>
      </div>
      {VALUES.map((v, i) => {
        const active = open === i;
        return (
          <div key={v.title} className="val group border-b border-white/10">
            <h3>
              <button
                type="button"
                className="flex w-full items-center gap-4 py-6 text-left md:gap-6 md:py-7"
                aria-expanded={active}
                aria-controls={`principle-${i}`}
                onClick={() => setOpen(active ? -1 : i)}
              >
                <span
                  className={`font-display text-xs font-bold tabular-nums tracking-[.2em] transition-colors ${active ? "text-accent" : "text-white/25 group-hover:text-accent/70"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block text-[10px] uppercase tracking-[.3em] text-white/30">
                    {v.kicker}
                  </span>
                  <span
                    className={`mt-1 block font-display text-2xl font-bold transition-colors md:text-3xl ${active ? "text-accent" : "text-white group-hover:text-accent/80"}`}
                  >
                    {v.title}
                  </span>
                </span>
                <span
                  className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${active ? "border-accent bg-accent" : "border-white/20 group-hover:border-accent/60"}`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute h-px w-3.5 transition-colors ${active ? "bg-ink" : "bg-white/70 group-hover:bg-accent"}`}
                  />
                  <span
                    className={`absolute h-3.5 w-px transition-all duration-300 ${active ? "rotate-90 bg-ink opacity-0" : "bg-white/70 group-hover:bg-accent"}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`principle-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <div className="max-w-md pb-7 pl-7 md:pl-11">
                  <p className="text-white/70">{v.text}</p>
                  <p className="mt-2 text-sm text-white/45">{v.note}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <p className="mt-8 flex items-center gap-3 text-sm text-white/40">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        No surprises. No lock-in. That&apos;s the deal.
      </p>
    </div>
  );
}

