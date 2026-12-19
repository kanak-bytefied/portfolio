"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { EXTRAS, FAQ, FLOW_SIM, SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { ArrowIcon, CheckIcon, CrossIcon } from "@/components/icons";
import { isCalm } from "@/lib/scroll";
import { Magnetic } from "@/components/motion/FloatArt";
import { Words } from "@/components/motion/anim";

/* ---------------- single marquee strip ---------------- */
export function MarqueeStrip() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm()) return;
    let x = 0,
      raf = 0,
      lastY = window.scrollY,
      vel = 0;
    const loop = () => {
      const el = ref.current;
      if (el) {
        const w = el.scrollWidth / 4 || 1;
        vel = vel * 0.9 + (window.scrollY - lastY) * 0.1;
        lastY = window.scrollY;
        x = (x + (1 + Math.abs(vel) * 0.25)) % w;
        el.style.transform = `translateX(${x > 0 ? x - w : x}px) skewX(${Math.max(-12, Math.min(12, vel * -0.4))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const words = [
    ...SERVICES.map((s) => s.name),
    ...SERVICES.map((s) => s.name),
    ...SERVICES.map((s) => s.name),
    ...SERVICES.map((s) => s.name),
  ];
  return (
    <div className="-rotate-2 bg-accent text-ink py-3 -mx-6 overflow-hidden">
      <div
        className="marq font-display font-extrabold text-3xl md:text-5xl"
        ref={ref}
      >
        {words.map((w, i) => (
          <span key={i} className="px-5">
            {w} <CrossIcon className="inline" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- sticky service index with scrollspy ---------------- */
export function ServiceIndex() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const secs = SERVICES.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(SERVICES.findIndex((s) => s.id === e.target.id));
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Service list" className="hidden lg:block">
      <div className="sticky top-28">
        <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/45">
          <span aria-hidden="true" className="text-accent-soft">
            <CrossIcon className="inline" />
          </span>{" "}
          Index
        </p>
        <ul>
          {SERVICES.map((s, i) => (
            <li key={s.id} className="border-b border-ink/10 first:border-t">
              <a
                href={`#${s.id}`}
                aria-current={i === active || undefined}
                className={`group relative flex items-center gap-3.5 py-4 pl-4 pr-1 transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                  i === active ? "translate-x-2" : "hover:translate-x-2"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute bottom-3 left-0 top-3 w-0.75 origin-top rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                    i === active ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span
                  className={`font-display text-xs font-extrabold tabular-nums transition-colors duration-300 ${i === active ? "text-ink" : "text-ink/35 group-hover:text-ink"}`}
                >
                  0{i + 1}
                </span>
                <span
className={`flex-1 font-display text-lg font-extrabold leading-[1.15] tracking-tight transition-colors duration-300 ${
                    i === active
                      ? "text-ink"
                      : "text-ink group-hover:text-ink"
                  }`}
                >
                  {s.name}
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-accent-soft transition-all duration-300 ${
                    i === active
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12h16m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* ---------------- workflow simulation ---------------- */
export function FlowSim() {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);

  const done = step >= FLOW_SIM.length - 1;

  // Manual start only: the simulation runs when the user presses
  // play (and loops while playing), never on scroll into view.

  // Advance one step at a time; after a pause at the end, loop back.
  useEffect(() => {
    if (!playing) return;
    const delay = step < 0 ? 350 : done ? 1800 : 650;
    const t = setTimeout(() => {
      if (done) setStep(-1);
      else setStep((s) => s + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [playing, step, done]);

  const toggle = () => setPlaying((p) => !p);
  const replay = () => {
    setStep(-1);
    setPlaying(true);
  };

  const logText =
    step < 0
      ? "Ready. A new enquiry is about to arrive."
      : done
        ? "Done. Your team heard about it in under a minute."
        : FLOW_SIM[step][2];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h2 split reveal max-w-3xl">
          <Words text="Watch an automation run" />
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            id="run"
            onClick={toggle}
            aria-pressed={playing}
            className="cursor-pointer rounded-full bg-accent px-8 py-4 font-semibold text-ink transition-transform duration-150 active:scale-95"
          >
            {playing
              ? "âšâš Pause"
              : step < 0
                ? "â–¶ Run the workflow"
                : done
                  ? "â–¶ Run again"
                  : "â–¶ Resume"}
          </button>
          <button
            type="button"
            onClick={replay}
            className="cursor-pointer rounded-full border border-white/25 px-8 py-4 font-semibold transition-transform duration-150 active:scale-95"
          >
            Replay <ArrowIcon />
          </button>
        </div>
      </div>
      <p className="mt-6 text-white/60 text-lg max-w-xl">
        A new enquiry arrives on your website. Press play and watch it travel —
        step by step — until your team hears about it.
      </p>
      <div className="mt-12 rounded-4xl border border-white/10 bg-panel/60 p-6 md:p-8">
        <div id="flow" className="flex flex-col lg:flex-row lg:items-stretch">
          {FLOW_SIM.map(([n, sub], i) => {
            const state = i <= step ? "done" : "todo";
            return (
              <div key={n} className="contents">
                {i > 0 && (
                  <div
                    className={`wire w-1 h-6 self-center lg:w-auto lg:h-1 lg:flex-1 lg:min-w-3 ${step >= i ? "on" : ""}`}
                    aria-hidden="true"
                  >
                    <i />
                  </div>
                )}
                <div
                  aria-current={i === step ? "step" : undefined}
                  className={`fnode relative shrink-0 rounded-2xl border px-5 pb-5 pt-6 lg:w-40 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                    state === "done"
                      ? "border-accent-soft/70 bg-accent-soft/25 text-white"
                      : "border-white/15 bg-white/3 text-white/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-1.5 -top-3 flex h-7 w-7 items-center justify-center rounded-full font-display text-xs font-extrabold transition-colors duration-500 ${
                      state === "done"
                        ? "bg-accent-soft text-ink"
                        : "bg-white/15 text-white/60"
                    }`}
                  >
                    {state === "done" ? <CheckIcon className="h-4 w-4" /> : i + 1}
                  </span>
                  <div className="font-display font-bold text-lg leading-tight">
                    {n}
                  </div>
                  <div
                    className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors duration-500 ${state === "done" ? "bg-white/10 text-white/80" : "bg-white/5 text-white/45"}`}
                  >
                    {sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div
          id="log"
          role="status"
          className="mt-8 rounded-2xl bg-black/25 px-6 py-5"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/45">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${playing ? "animate-pulse bg-accent-soft" : "bg-white/25"}`}
              />
              {playing
                ? done
                  ? "Restarting"
                  : "Automation running"
                : done
                  ? "Complete"
                  : step < 0
                    ? "Ready"
                    : "Paused"}
            </span>
            <span className="text-xs tabular-nums text-white/40">
              {Math.max(step + 1, 0)} / {FLOW_SIM.length}
            </span>
          </div>
          <p key={step} className="flowlog mt-2 text-lg">
            {logText}
          </p>
          <div className="mt-4 h-1.5 rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent-soft transition-all duration-700 ease-out"
              style={{
                width: `${(Math.max(step + 1, 0) / FLOW_SIM.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-white/40">
        A simulation for illustration. No data is sent anywhere.
      </p>
    </div>
  );
}

/* ---------------- pricing / engagement model cards ---------------- */
/** Tilt + spotlight hover card. The GSAP entrance (.pop, in ServicesHeroFx)
 *  owns the OUTER wrapper's transform; tilt/spotlight live on the inner card
 *  so the two never fight over the same element. Direct DOM style writes
 *  (no React state) keep pointermove at full frame rate. */
export function ModelCard({
  name,
  sub,
  points,
  cls,
}: {
  name: string;
  sub: string;
  points: string[];
  cls: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  // the lime card is light — its spotlight is a soft ink wash, the dark cards get white glow
  const darkSpot = cls.includes("bg-accent");

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (
      !el ||
      isCalm() ||
      !window.matchMedia("(hover:hover) and (pointer:fine)").matches
    )
      return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transition = "transform .12s ease-out";
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 10).toFixed(2)}deg) rotateY(${((px - 0.5) * 10).toFixed(2)}deg) translateY(-6px) scale(1.02)`;
    const spot = spotRef.current;
    if (spot) {
      spot.style.background = `radial-gradient(260px circle at ${Math.round(e.clientX - r.left)}px ${Math.round(e.clientY - r.top)}px, ${darkSpot ? "rgba(3,7,25,.12)" : "rgba(255,255,255,.16)"}, transparent 65%)`;
    }
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
    el.style.transform = "";
  };

  return (
    <div className="pop h-full">
      <div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`group relative flex h-full flex-col rounded-4xl p-8 shadow-xl shadow-black/20 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/40 will-change-transform ${cls}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-4xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <h3
          className="relative font-display font-extrabold text-4xl"
          style={{ transform: "translateZ(24px)" }}
        >
          {name}
        </h3>
        <p
          className="relative mt-2 opacity-70"
          style={{ transform: "translateZ(18px)" }}
        >
          {sub}
        </p>
        <ul
          className="relative mt-8 flex-1 space-y-3"
          style={{ transform: "translateZ(14px)" }}
        >
          {points.map((p) => (
            <li key={p}><CheckIcon className="shrink-0 h-4 w-4 text-accent" /> {p}</li>
          ))}
        </ul>
        <div
          className="relative mt-10"
          style={{ transform: "translateZ(20px)" }}
        >
          <Magnetic className="w-full">
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(name)}`}
              className="mag group/cta block rounded-full border border-current py-3 text-center font-semibold"
            >
              Ask about this{" "}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover/cta:translate-x-1"
              >
                <ArrowIcon />
              </span>
            </a>
          </Magnetic>
        </div>
      </div>
    </div>
  );
}

/* ---------------- estimator ---------------- */
export function Estimator() {
  const [picked, setPicked] = useState<string[]>([SERVICES[0].id]);
  const [extras, setExtras] = useState<string[]>([]);
  const base = SERVICES.filter((s) => picked.includes(s.id)).reduce(
    (a, s) => a + s.weeks,
    0,
  );
  const extraWeeks = EXTRAS.filter(([n]) => extras.includes(n)).reduce(
    (a, [, w]) => a + w,
    0,
  );
  const weeks = base + extraWeeks;
  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const summary = [
    ...SERVICES.filter((s) => picked.includes(s.id)).map((s) => s.name),
    ...extras,
  ];
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent("Project plan")}&body=${encodeURIComponent(
    `Hi Suman,\n\nI'd like to plan a project:\n${summary.map((s) => `- ${s}`).join("\n")}\nRough timeline: ${weeks} weeks.\n`,
  )}`;

  return (
    <div className="wrap grid lg:grid-cols-[1.2fr_.8fr] gap-12 items-start">
      <div>
        <h2 className="h2 split reveal">
          <Words text="Plan your project" />
        </h2>
        <h3 className="mt-10 font-display font-bold text-2xl">
          What do you need?
        </h3>
        <div id="opts" className="mt-4 flex flex-wrap gap-3">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              className="opt cursor-pointer rounded-full border-2 border-ink px-5 py-2.5 font-semibold"
              aria-pressed={picked.includes(s.id)}
              onClick={() => toggle(picked, setPicked, s.id)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <h3 className="mt-10 font-display font-bold text-2xl">
          Anything extra?
        </h3>
        <div id="extras" className="mt-4 flex flex-wrap gap-3">
          {EXTRAS.map(([n]) => (
            <button
              key={n}
              className="opt cursor-pointer rounded-full border-2 border-ink px-5 py-2.5 font-semibold"
              aria-pressed={extras.includes(n)}
              onClick={() => toggle(extras, setExtras, n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-4xl bg-ink text-white p-8 lg:sticky lg:top-28">
        <div className="text-white/60">Rough timeline</div>
        <div
          id="weeks"
          className="font-display font-extrabold text-6xl md:text-7xl text-accent mt-2 tabular-nums"
          aria-live="polite"
        >
          {weeks}{" "}
          <span className="text-3xl">{weeks === 1 ? "week" : "weeks"}</span>
        </div>
        <div className="mt-4 h-2 rounded bg-white/10">
          <div
            id="meter"
            className="h-full rounded bg-accent-soft transition-all duration-700"
            style={{ width: `${Math.min(100, (weeks / 16) * 100)}%` }}
          />
        </div>
        <ul id="summary" className="mt-6 space-y-2">
          {summary.map((s) => (
            <li key={s}><CrossIcon className="shrink-0 h-4 w-4 text-accent" /> {s}</li>
          ))}
        </ul>
        <Magnetic className="w-full">
          <a
            id="send"
            href={mailto}
            className="mag mt-8 block text-center rounded-full bg-accent text-ink font-semibold px-8 py-4"
          >
            Email me this plan
          </a>
        </Magnetic>
        <p className="mt-4 text-sm text-white/50">
          A guide only. The fixed quote comes after our first call.
        </p>
      </div>
    </div>
  );
}

/* ---------------- FAQ accordion ---------------- */
export function FaqList({
  items = FAQ,
}: { items?: Array<[string, string]> } = {}) {
  const [open, setOpen] = useState(0);
  return (
    <div id="faqs" className="border-t border-ink/15">
      {items.map(([q, a], i) => (
        <div key={q} className="border-b border-ink/15">
          <button
            id={`faq-btn-${i}`}
            aria-controls={`faq-panel-${i}`}
            className="w-full flex cursor-pointer items-center justify-between gap-4 text-left min-h-[56px] py-3"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span className="font-display font-bold text-xl md:text-2xl">
              {q}
            </span>
            <span
              className="text-3xl transition-transform duration-300"
              style={{ transform: open === i ? "rotate(45deg)" : "" }}
            >
              +
            </span>
          </button>
          <div
            id={`faq-panel-${i}`}
            role="region"
            aria-labelledby={`faq-btn-${i}`}
            aria-hidden={open !== i}
            className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
          >
            <div className="min-h-0 overflow-hidden">
              <p className="pb-6 text-body-paper text-[15px]">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

