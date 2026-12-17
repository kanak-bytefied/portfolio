"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Words } from "@/components/motion/anim";
import {
  SiClaude,
  SiDocker,
  SiGsap,
  SiHubspot,
  SiMake,
  SiN8N,
  SiNodedotjs,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
  SiZapier,
} from "react-icons/si";
import type { IconType } from "react-icons";
import {
  CHART_DATA,
  CHART_YEARS,
  ENGAGEMENT_MODELS_SECTION,
  MARQUEE_WORDS,
  TECH_TOOLS_SECTION,
} from "@/data/home";
import { MODELS, SERVICES } from "@/data/services";
import { CONTACT_CHANNELS, SITE } from "@/data/site";
import { TOOLBOX } from "@/data/about";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import { ArrowIcon, CheckIcon, CrossIcon } from "@/components/icons";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- Double marquee (scroll-velocity reactive) ---------------- */
export function Marquees() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm()) return;
    let x1 = 0,
      x2 = 0,
      raf = 0,
      lastY = window.scrollY,
      vel = 0;
    const loop = () => {
      const y = window.scrollY;
      vel = vel * 0.9 + (y - lastY) * 0.1;
      lastY = y;
      [
        [a, 1, vel],
        [b, -1, vel],
      ].forEach(([r, dir]) => {
        const el = (r as React.RefObject<HTMLDivElement>).current;
        if (!el) return;
        const w = el.scrollWidth / 4 || 1;
        let cur = dir === 1 ? x1 : x2;
        cur = (cur + (dir as number) * (1 + Math.abs(vel) * 0.25)) % w;
        if (dir === 1) x1 = cur;
        else x2 = cur;
        el.style.transform = `translateX(${cur > 0 ? cur - w : cur}px) skewX(${Math.max(-12, Math.min(12, vel * -0.4))}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const words = [
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
  ];
  return (
    <div className="relative py-10 overflow-hidden" aria-hidden="true">
      <div className="-rotate-2 bg-accent text-ink py-3 -mx-6">
        <div
          className="marq font-display font-extrabold text-3xl md:text-5xl"
          ref={a}
        >
              {words.map((w, i) => (
            <span key={i} className="px-5">
              {w} <CrossIcon className="inline" />
            </span>
          ))}
        </div>
      </div>
      <div className="rotate-1 bg-accent-soft py-3 -mx-6 -mt-3">
        <div
          className="marq font-display font-bold text-xl md:text-3xl"
          ref={b}
        >
          {words.map((w, i) => (
            <span key={i} className="px-5">
              {w} <CrossIcon className="inline" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Lanyard photo card ---------------- */
/* Double-strand fabric loop geometry (viewBox 140x120, each strand 22 wide).
   Two strands hang from the top (as off-frame around the neck), bow gently
   outward mid-way, then converge into the clip. `bend` shifts the mid
   control points so both strands lag/bow as the card swings instead of
   rotating rigidly with it; the right strand trails slightly more, so the
   loop subtly opens/closes while swinging like real fabric. */
function strapPaths(bend: number) {
  const b = Math.max(-22, Math.min(22, bend));
  const strand = (topX: number, c1x: number, c2x: number, endX: number) => {
    const line = (ox: number) =>
      `M ${topX + ox} 0 C ${c1x + ox} 38, ${c2x + ox} 78, ${endX + ox} 114`;
    const body = [
      `M ${topX - 11} 0 C ${c1x - 11} 38, ${c2x - 11} 78, ${endX - 11} 114`,
      `L ${endX + 11} 114 C ${c2x + 11} 78, ${c1x + 11} 38, ${topX + 11} 0 Z`,
    ].join(" ");
    return {
      body,
      foldDark: line(-4),
      foldLight: line(5),
      stitchA: line(-7.5),
      stitchB: line(7.5),
      twist: `M ${endX - 11} 92 L ${endX + 11} 102 L ${endX + 11} 110 L ${endX - 11} 100 Z`,
      text: line(0),
    };
  };
  const left = strand(45, 37 + b * 0.25, 43 + b * 0.85, 58 + b * 0.35);
  const right = strand(95, 103 + b * 0.3, 97 + b, 82 + b * 0.4);
  return {
    bodyL: left.body,
    bodyR: right.body,
    foldDarkL: left.foldDark,
    foldDarkR: right.foldDark,
    foldLightL: left.foldLight,
    foldLightR: right.foldLight,
    stitchLL: left.stitchA,
    stitchLR: left.stitchB,
    stitchRL: right.stitchA,
    stitchRR: right.stitchB,
    twistL: left.twist,
    twistR: right.twist,
    textL: left.text,
    textR: right.text,
  };
}
export function Lanyard() {
  const ref = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm()) return;
    const strap = strapRef.current;
    const parts = new Map<string, Element>();
    strap?.querySelectorAll("[data-part]").forEach((node) => {
      parts.set(node.getAttribute("data-part") ?? "", node);
    });
    let a = 9,
      v = 0,
      down = false,
      x0 = 0,
      a0 = 0,
      vis = true,
      raf = 0;
    let targetA = a,
      hoverRot = 0,
      targetHoverRot = 0;
    let lastT = performance.now();

    const downFn = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("label")) return;
      down = true;
      x0 = e.clientX;
      a0 = a;
      targetA = a;
      v = 0;
      el.setPointerCapture(e.pointerId);
    };
    const moveFn = (e: PointerEvent) => {
      if (!down) return;
      // Raw target from the pointer; the tick smooths `a` toward it,
      // so the card trails the pointer instead of snapping 1:1 to it.
      targetA = Math.max(-40, Math.min(40, a0 - (e.clientX - x0) / 6));
    };
    const upFn = () => {
      if (!down) return;
      down = false;
      // Carry the drag's release velocity into the swing, boosted a
      // touch, so letting go flings the card into a bigger hang.
      v = Math.max(-110, Math.min(110, v)) * 1.3;
    };

    // Subtle hover rotation (Z-axis only, like drag but subtle)
    const hoverFn = (e: MouseEvent) => {
      if (down) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dx = e.clientX - cx;
      const halfW = rect.width / 2;
      if (Math.abs(dx) < halfW * 1.2) {
        targetHoverRot = Math.max(-4, Math.min(4, (dx / halfW) * 4));
      } else {
        targetHoverRot = 0;
      }
    };

    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
    });
    io.observe(el);
    window.addEventListener("mousemove", hoverFn);

    const tick = (now: number) => {
      // dt-based physics: same motion at 60Hz and 144Hz alike.
      const dt = Math.min((now - lastT) / 1000, 1 / 30);
      lastT = now;
      if (vis) {
        if (down) {
          // Exponential follow + smoothed velocity tracking for the fling.
          const prevA = a;
          a += (targetA - a) * (1 - Math.exp(-dt * 20));
          if (dt > 0) v = v * 0.65 + ((a - prevA) / dt) * 0.35;
        } else {
          // Damped pendulum: ~1.2s period, light damping, so a release
          // swings overshoot -> undershoot several times before settling.
          const omega2 = 28;
          const damping = 1.15;
          const h = dt / 2;
          for (let i = 0; i < 2; i++) {
            v += (-omega2 * a - damping * v) * h;
            a += v * h;
          }
          if (Math.abs(a) < 0.02 && Math.abs(v) < 0.05) {
            a = 0;
            v = 0;
          }
        }
        // Smooth hover interpolation (frame-rate independent)
        hoverRot += (targetHoverRot - hoverRot) * (1 - Math.exp(-dt * 8));
        // Barely-there idle sway so the card always hangs alive.
        const idleSway = Math.sin(now * 0.0007) * 0.8;
        el.style.transform = `rotate(${a + hoverRot + idleSway}deg)`;
        // Fabric lag: both strands bow away from the swing direction/
        // velocity, trailing behind the card like a real ribbon loop.
        if (parts.size) {
          const p = strapPaths(-v * 0.12 - a * 0.35);
          const set = (key: string, d: string) =>
            parts.get(key)?.setAttribute("d", d);
          set("bodyL", p.bodyL);
          set("bodyR", p.bodyR);
          set("shadowL", p.bodyL);
          set("shadowR", p.bodyR);
          set("foldDarkL", p.foldDarkL);
          set("foldDarkR", p.foldDarkR);
          set("foldLightL", p.foldLightL);
          set("foldLightR", p.foldLightR);
          set("twistL", p.twistL);
          set("twistR", p.twistR);
          set("stitchLL", p.stitchLL);
          set("stitchLR", p.stitchLR);
          set("stitchRL", p.stitchRL);
          set("stitchRR", p.stitchRR);
          set("textPathL", p.textL);
          set("textPathR", p.textR);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointerdown", downFn);
    el.addEventListener("pointermove", moveFn);
    el.addEventListener("pointerup", upFn);
    el.addEventListener("pointercancel", upFn);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("mousemove", hoverFn);
      el.removeEventListener("pointerdown", downFn);
      el.removeEventListener("pointermove", moveFn);
      el.removeEventListener("pointerup", upFn);
      el.removeEventListener("pointercancel", upFn);
    };
  }, []);

  const strap0 = strapPaths(-3);
  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={ref}
        className="origin-top flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none will-change-transform"
        style={{ transform: "rotate(9deg)" }}
      >
        <svg
          ref={strapRef}
          viewBox="0 0 140 120"
          className="w-35 h-30 overflow-visible"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="strapShade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--color-accent)" />
              <stop offset="28%" stopColor="var(--color-accent-soft)" />
              <stop offset="48%" stopColor="var(--color-accent-soft)" />
              <stop offset="72%" stopColor="var(--color-accent-soft)" />
              <stop offset="100%" stopColor="var(--color-accent)" />
            </linearGradient>
            <filter id="strapSoft" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <path
              id="strapTextPathL"
              data-part="textPathL"
              d={strap0.textL}
              fill="none"
            />
            <path
              id="strapTextPathR"
              data-part="textPathR"
              d={strap0.textR}
              fill="none"
            />
          </defs>
          <path
            data-part="shadowL"
            d={strap0.bodyL}
            transform="translate(3 5)"
            fill="#030719"
            opacity="0.14"
            filter="url(#strapSoft)"
          />
          <path
            data-part="shadowR"
            d={strap0.bodyR}
            transform="translate(3 5)"
            fill="#030719"
            opacity="0.14"
            filter="url(#strapSoft)"
          />
          <path data-part="bodyL" d={strap0.bodyL} fill="url(#strapShade)" />
          <path data-part="bodyR" d={strap0.bodyR} fill="url(#strapShade)" />
          <path
            data-part="foldDarkL"
            d={strap0.foldDarkL}
            fill="none"
            stroke="#030719"
            strokeOpacity="0.16"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#strapSoft)"
          />
          <path
            data-part="foldDarkR"
            d={strap0.foldDarkR}
            fill="none"
            stroke="#030719"
            strokeOpacity="0.16"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#strapSoft)"
          />
          <path
            data-part="foldLightL"
            d={strap0.foldLightL}
            fill="none"
            stroke="var(--color-paper)"
            strokeOpacity="0.22"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#strapSoft)"
          />
          <path
            data-part="foldLightR"
            d={strap0.foldLightR}
            fill="none"
            stroke="var(--color-paper)"
            strokeOpacity="0.22"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#strapSoft)"
          />
          <path
            data-part="twistL"
            d={strap0.twistL}
            fill="#030719"
            opacity="0.12"
            filter="url(#strapSoft)"
          />
          <path
            data-part="twistR"
            d={strap0.twistR}
            fill="#030719"
            opacity="0.12"
            filter="url(#strapSoft)"
          />
          <path
            data-part="stitchLL"
            d={strap0.stitchLL}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <path
            data-part="stitchLR"
            d={strap0.stitchLR}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <path
            data-part="stitchRL"
            d={strap0.stitchRL}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <path
            data-part="stitchRR"
            d={strap0.stitchRR}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.38"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
          <text className="fill-white text-[9px] font-bold tracking-[0.22em]">
            <textPath
              href="#strapTextPathL"
              startOffset="50%"
              textAnchor="middle"
            >
              SUMAN
            </textPath>
          </text>
          <text className="fill-white text-[9px] font-bold tracking-[0.22em]">
            <textPath
              href="#strapTextPathR"
              startOffset="50%"
              textAnchor="middle"
            >
              PATWARY
            </textPath>
          </text>
        </svg>
        <div
          className="relative -mt-2 flex h-5 w-16 items-center justify-center rounded-md shadow-md shadow-ink/30"
          style={{
            background:
              "linear-gradient(180deg,#e8eaef 0%,#b9bec9 38%,#8f96a5 62%,#cdd2dc 100%)",
          }}
        >
          <span className="h-1.5 w-8 rounded-full bg-ink/55" />
          <span
            aria-hidden="true"
            className="absolute -top-4 left-1/2 h-7 w-6 -translate-x-1/2 rounded-full border-[3px] border-zinc-300 shadow-sm"
          />
        </div>
        <div className="w-72 rounded-3xl bg-ink text-white p-4 shadow-2xl shadow-accent-soft/30 -mt-1">
          <div className="block relative aspect-4/5 rounded-2xl overflow-hidden pointer-events-none bg-accent-soft">
            <img
              src="/images/suman.webp"
              alt="Suman Patwary"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex justify-between items-end mt-4 px-1">
            <div>
              <div className="font-display font-extrabold text-2xl">
                Suman Patwary
              </div>
              <div className="text-white/60 text-sm">
                AI and full stack developer
              </div>
            </div>
            <div className="text-accent text-3xl"><CrossIcon /></div>
          </div>
        </div>
      </div>
      <p className="mt-6 text-sm text-ink/50">Drag the card and let go</p>
    </div>
  );
}

/* ---------------- Projects-per-year chart ---------------- */
export function ChartBlock() {
  const [kind, setKind] = useState("all");
  const [pick, setPick] = useState(4);
  const names = ["AI", "SaaS", "Web"];
  const val = (i: number) =>
    kind === "all"
      ? CHART_DATA[i].reduce((a, b) => a + b, 0)
      : CHART_DATA[i][+kind];
  const max = Math.max(...CHART_YEARS.map((_, i) => val(i)), 1);
  const readout = `${CHART_YEARS[pick]}: ${val(pick)} ${kind === "all" ? "projects" : `${names[+kind]} projects`} completed. ${
    kind === "all"
      ? CHART_DATA[pick].map((n, k) => `${n} ${names[k]}`).join(", ") + "."
      : ""
  }`;
  return (
    <div className="mt-20 rounded-4xl bg-ink text-white p-6 md:p-10">
      <div className="flex flex-wrap justify-between gap-4 items-end">
        <h3 className="font-display font-bold text-3xl md:text-4xl">
          Projects completed every year
        </h3>
        <div
          className="flex rounded-full border border-white/15 p-1 text-sm"
          role="group"
          aria-label="Project type"
        >
          {[
            ["all", "All"],
            ["0", "AI"],
            ["1", "SaaS"],
            ["2", "Web"],
          ].map(([k, label]) => (
            <button
              key={k}
              data-k={k}
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className="rounded-full px-4 py-1.5"
              style={
                kind === k
                  ? { background: "var(--color-accent)", color: "#030719" }
                  : undefined
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-white/60 min-h-12" aria-live="polite">
        {readout}
      </p>
      <div
        id="chart"
        className="mt-4 flex items-end gap-2 md:gap-6 h-72 border-b border-white/15"
      >
        {CHART_YEARS.map((y, i) => {
          const v = val(i);
          return (
            <button
              key={y}
              className="relative flex-1 h-full flex items-end"
              data-i={i}
              aria-label={`${y}: ${v} projects`}
              aria-pressed={i === pick}
              onClick={() => setPick(i)}
              onMouseEnter={() => setPick(i)}
              onFocus={() => setPick(i)}
            >
              <span
                className="bar relative block w-full rounded-t-xl md:rounded-t-2xl"
                style={{
                  height: `${(v / max) * 86}%`,
                  background: i === pick ? "var(--color-accent)" : "var(--color-accent-soft)",
                  transition:
                    "height .7s cubic-bezier(.7,0,.2,1),background .3s",
                }}
              >
                <b className="absolute -top-8 inset-x-0 font-display text-xl md:text-2xl">
                  {v}
                </b>
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2 md:gap-6 mt-3 text-sm text-white/50">
        {CHART_YEARS.map((y) => (
          <span key={y} className="flex-1 text-center">
            {y}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Home services (compact cards) ---------------- */
const SERVICE_ICONS: Record<string, IconType> = {
  automation: SiN8N,
  saas: SiNextdotjs,
  fullstack: SiReact,
  websites: SiTailwindcss,
  chatbot: SiClaude,
  integration: SiZapier,
} as const;

export function ServiceCards() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card");
      if (cards.length)
        gsap.from(cards, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: cards[0], start: "top 85%", once: true },
        });
    }, scope);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={scope} className="grid gap-6 md:grid-cols-3">
      {SERVICES.map((s) => {
        const Icon = SERVICE_ICONS[s.id];
        return (
          <article
            key={s.id}
            className="svc-card flex flex-col gap-4 rounded-xl border border-ink/20 bg-white p-6 shadow-sm transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-accent"
          >
            <div className="flex shrink-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-white">
                <Icon size={20} aria-hidden="true" />
              </div>
            </div>
            <h3 className="font-display font-bold text-xl tracking-tight text-ink">
              {s.name}
            </h3>
            <p className="text-base text-ink leading-relaxed line-clamp-2">
              {s.blurb}
            </p>
            <div className="mt-auto flex items-center gap-2">
              <span className="shrink-0 rounded-full border border-ink/30 px-3 py-1 text-sm font-semibold text-ink">
                {s.weeks} week{s.weeks === 1 ? "" : "s"}
              </span>
            </div>
            <Link
              href={`/services#${s.id}`}
              className="mt-auto inline-flex items-center gap-1 font-semibold text-accent-ink text-sm transition-transform duration-300 hover:translate-x-1"
            >
              See details <ArrowIcon />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/* ---------------- Home engagement models (static cards) ---------------- */
export function EngagementModels() {
  const scope = useRef<HTMLDivElement>(null);
  const emailChannel = CONTACT_CHANNELS.find((c) => c.id === "email");
  const email = emailChannel?.value ?? SITE.email;

  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".engagement-card");
      if (cards.length)
        gsap.from(cards, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: cards[0], start: "top 85%", once: true },
        });
    }, scope);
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
      id="engagement"
      ref={scope}
      className={`${SECTION_THEME.engagement.bg} ${SECTION_THEME.engagement.fg} py-20 md:py-28`}
    >
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-14">
          <div>
            <h2 className="h2 split reveal max-w-4xl">
              <Words text={ENGAGEMENT_MODELS_SECTION.heading} />
            </h2>
            <p className="mt-4 text-lg text-body max-w-xl">
              {ENGAGEMENT_MODELS_SECTION.subtext}
            </p>
          </div>
          <Link
            href="/services#models"
            className="inline-block rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Compare in detail <ArrowIcon />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {MODELS.map((m) => (
            <article
              key={m.id}
                className={`engagement-card flex h-full flex-col rounded-3xl bg-panel border ${m.badge ? "border-accent" : "border-white/10"} p-8 pt-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 ${
                m.badge ? "hover:border-accent" : "hover:border-white/30"
              }`}
            >
              {m.badge && (
                <span
                  className="mb-6 inline-flex items-center rounded-full border border-accent bg-ink text-accent px-3 py-1 text-[13px] font-semibold uppercase tracking-tight"
                >
                  {m.badge}
                </span>
              )}
              <h3 className="font-display font-bold text-[24px] text-white">
                {m.name}
              </h3>
              <p className="mt-4 text-lg text-body leading-relaxed">
                {m.sub}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <CheckIcon className="shrink-0 h-4 w-4 text-accent" />
                    <span className="text-[15px] leading-relaxed text-body">
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(
                  `Project enquiry: ${m.name}`,
                )}`}
                className="mt-auto inline-block rounded-full border border-white/25 px-7 py-3 font-semibold text-sm text-white transition-colors hover:bg-white hover:text-ink"
              >
                Start this
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Home tech/tools row (static chips) ---------------- */
const TOOL_ICONS: Record<string, { icon: IconType; color: string } | null> = {
  "Next.js": { icon: SiNextdotjs, color: "#000000" },
  React: { icon: SiReact, color: "#61DAFB" },
  Node: { icon: SiNodedotjs, color: "#339933" },
  PostgreSQL: { icon: SiPostgresql, color: "#336791" },
  Tailwind: { icon: SiTailwindcss, color: "#06B6D4" },
  GSAP: { icon: SiGsap, color: "#88CE02" },
  Claude: { icon: SiClaude, color: "#D9753D" },
  OpenAI: null,
  n8n: { icon: SiN8N, color: "#EE6734" },
  Make: { icon: SiMake, color: "#FF0063" },
  Stripe: { icon: SiStripe, color: "#635BFF" },
  Supabase: { icon: SiSupabase, color: "#3ECF8E" },
  RAG: null,
  Docker: { icon: SiDocker, color: "#2496ED" },
  WordPress: { icon: SiWordpress, color: "#21759B" },
  "REST APIs": null,
  HubSpot: { icon: SiHubspot, color: "#FF7A59" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
};

export function TechTools() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      const chips = gsap.utils.toArray<HTMLElement>(".tech-chip");
      if (chips.length)
        gsap.from(chips, {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.03,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: scope.current, start: "top 85%", once: true },
        });
    }, scope);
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
      id="tech"
      ref={scope}
      className={`${SECTION_THEME.tech.bg} ${SECTION_THEME.tech.fg} py-14 md:py-16`}
    >
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
          <div>
            <h2 className="h2 split reveal">
              <Words text={TECH_TOOLS_SECTION.heading} />
            </h2>
            <p className="mt-4 text-ink text-lg max-w-xl">
              {TECH_TOOLS_SECTION.subtext}
            </p>
          </div>
          <Link
            href={TECH_TOOLS_SECTION.linkHref}
            className="inline-block rounded-full border border-ink px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {TECH_TOOLS_SECTION.linkLabel} <ArrowIcon />
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-3" role="list" aria-label="Tools and technologies">
          {TOOLBOX.map((t) => {
            const entry = TOOL_ICONS[t];
            const Icon = entry?.icon ?? null;
            const color = entry?.color;
            return (
              <span
                key={t}
                className="tech-chip flex items-center gap-2 rounded-full border border-ink/20 bg-white text-ink px-4 py-2 text-base font-medium"
                role="listitem"
              >
                {Icon ? (
                  <Icon
                    size={16}
                    aria-hidden="true"
                    style={{ color }}
                    className="shrink-0"
                  />
                ) : null}
                {t}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}


