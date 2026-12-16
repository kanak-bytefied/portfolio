"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CHART_DATA, CHART_YEARS, MARQUEE_WORDS } from "@/data/home";
import { SERVICES, SERVICE_SHOT } from "@/data/services";
import { isCalm } from "@/lib/scroll";

/* ---------------- Hero particle canvas ---------------- */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || isCalm()) return;
    const x = c.getContext("2d");
    if (!x) return;
    let W = 0, H = 0, raf = 0, mx = -999, my = -999, vis = true;
    type P = { x: number; y: number; vx: number; vy: number };
    let pts: P[] = [];
    const size = () => {
      W = c.width = c.offsetWidth; H = c.height = c.offsetHeight;
      pts = Array.from({ length: Math.min(90, Math.max(10, W / 16 | 0)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
    };
    size();
    const hero = c.parentElement;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(c);
    window.addEventListener("resize", size);
    hero?.addEventListener("pointermove", onMove as EventListener);
    const frame = () => {
      if (vis) {
        x.clearRect(0, 0, W, H);
        pts.forEach((p, i) => {
          p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
          x.fillStyle = "rgba(245,246,248,.35)";
          x.fillRect(p.x, p.y, 2, 2);
          const d = Math.hypot(p.x - mx, p.y - my);
          if (d < 170) {
            x.strokeStyle = `rgba(199,255,0,${1 - d / 170})`;
            x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(mx, my); x.stroke();
          }
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j], e = Math.hypot(p.x - q.x, p.y - q.y);
            if (e < 110) {
              x.strokeStyle = `rgba(126,58,242,${(1 - e / 110) * 0.5})`;
              x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
            }
          }
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      hero?.removeEventListener("pointermove", onMove as EventListener);
      io.disconnect();
    };
  }, []);
  return <canvas id="field" ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

/* ---------------- Double marquee (scroll-velocity reactive) ---------------- */
export function Marquees() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isCalm()) return;
    let x1 = 0, x2 = 0, raf = 0, lastY = window.scrollY, vel = 0;
    const loop = () => {
      const y = window.scrollY;
      vel = vel * 0.9 + (y - lastY) * 0.1;
      lastY = y;
      [[a, 1, vel], [b, -1, vel]].forEach(([r, dir]) => {
        const el = (r as React.RefObject<HTMLDivElement>).current;
        if (!el) return;
        const w = el.scrollWidth / 4 || 1;
        let cur = dir === 1 ? x1 : x2;
        cur = (cur + (dir as number) * (1 + Math.abs(vel) * 0.25)) % w;
        if (dir === 1) x1 = cur; else x2 = cur;
        el.style.transform = `translateX(${cur > 0 ? cur - w : cur}px) skewX(${Math.max(-12, Math.min(12, vel * -0.4))}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="relative py-10 overflow-hidden" aria-hidden="true">
      <div className="-rotate-2 bg-lime text-ink py-3 -mx-6">
        <div className="marq font-display font-extrabold text-3xl md:text-5xl" ref={a}>
          {words.map((w, i) => <span key={i} className="px-5">{w} ✳</span>)}
        </div>
      </div>
      <div className="rotate-1 bg-violet py-3 -mx-6 -mt-3">
        <div className="marq font-display font-bold text-xl md:text-3xl" ref={b}>
          {words.map((w, i) => <span key={i} className="px-5">{w} ✳</span>)}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Lanyard photo card ---------------- */
export function Lanyard() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm()) return;
    let a = 9, v = 0, down = false, x0 = 0, a0 = 0, vis = true, raf = 0;
    let targetA = a, hoverRot = 0, targetHoverRot = 0;
    let lastT = performance.now();

    const downFn = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("label")) return;
      down = true; x0 = e.clientX; a0 = a; targetA = a; v = 0;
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

    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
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
          if (Math.abs(a) < 0.02 && Math.abs(v) < 0.05) { a = 0; v = 0; }
        }
        // Smooth hover interpolation (frame-rate independent)
        hoverRot += (targetHoverRot - hoverRot) * (1 - Math.exp(-dt * 8));
        // Barely-there idle sway so the card always hangs alive.
        const idleSway = Math.sin(now * 0.0007) * 0.8;
        el.style.transform = `rotate(${a + hoverRot + idleSway}deg)`;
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

  return (
    <div className="relative flex flex-col items-center">
      <div ref={ref} className="origin-top flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none will-change-transform" style={{ transform: "rotate(9deg)" }}>
        <div className="w-10 h-24 bg-violet text-white text-[10px] flex items-center justify-center [writing-mode:vertical-rl] font-bold">SUMAN PATWARY</div>
        <div className="w-14 h-4 rounded bg-ink" />
        <div className="w-72 rounded-3xl bg-ink text-white p-4 shadow-2xl shadow-violet/30 -mt-1">
          <div className="block relative aspect-4/5 rounded-2xl overflow-hidden pointer-events-none bg-violet">
            <img
              src="/images/suman.webp"
              alt="Suman Patwary"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex justify-between items-end mt-4 px-1">
            <div>
              <div className="font-display font-extrabold text-2xl">Suman Patwary</div>
              <div className="text-white/60 text-sm">AI and full stack developer</div>
            </div>
            <div className="text-lime text-3xl">✳</div>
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
  const val = (i: number) => (kind === "all" ? CHART_DATA[i].reduce((a, b) => a + b, 0) : CHART_DATA[i][+kind]);
  const max = Math.max(...CHART_YEARS.map((_, i) => val(i)), 1);
  const readout = `${CHART_YEARS[pick]}: ${val(pick)} ${kind === "all" ? "projects" : `${names[+kind]} projects`} completed. ${
    kind === "all" ? CHART_DATA[pick].map((n, k) => `${n} ${names[k]}`).join(", ") + "." : ""
  }`;
  return (
    <div className="mt-20 rounded-4xl bg-ink text-white p-6 md:p-10">
      <div className="flex flex-wrap justify-between gap-4 items-end">
        <h3 className="font-display font-bold text-3xl md:text-4xl">Projects completed every year</h3>
        <div className="flex rounded-full border border-white/15 p-1 text-sm" role="group" aria-label="Project type">
          {[["all", "All"], ["0", "AI"], ["1", "SaaS"], ["2", "Web"]].map(([k, label]) => (
            <button
              key={k} data-k={k} aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className="rounded-full px-4 py-1.5"
              style={kind === k ? { background: "#C7FF00", color: "#0D1321" } : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-white/60 min-h-12" aria-live="polite">{readout}</p>
      <div id="chart" className="mt-4 flex items-end gap-2 md:gap-6 h-72 border-b border-white/15">
        {CHART_YEARS.map((y, i) => {
          const v = val(i);
          return (
            <button
              key={y} className="relative flex-1 h-full flex items-end" data-i={i}
              aria-label={`${y}: ${v} projects`} aria-pressed={i === pick}
              onClick={() => setPick(i)}
              onMouseEnter={() => setPick(i)}
              onFocus={() => setPick(i)}
            >
              <span
                className="bar relative block w-full rounded-t-xl md:rounded-t-2xl"
                style={{ height: `${(v / max) * 86}%`, background: i === pick ? "#C7FF00" : "#7E3AF2", transition: "height .7s cubic-bezier(.7,0,.2,1),background .3s" }}
              >
                <b className="absolute -top-8 inset-x-0 font-display text-xl md:text-2xl">{v}</b>
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2 md:gap-6 mt-3 text-sm text-white/50">
        {CHART_YEARS.map((y) => <span key={y} className="flex-1 text-center">{y}</span>)}
      </div>
    </div>
  );
}

/* ---------------- Services cards (image-led) ---------------- */
// Each service is represented by a real project screen (SERVICE_SHOT in data/services).

export function ServiceCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <Link
          key={s.id}
          href={`/services#${s.id}`}
          aria-label={`${s.name} — see full service`}
          className="pop group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel shadow-xl shadow-black/25 transition-[translate,rotate,scale,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 focus-visible:ring-2 focus-visible:ring-lime"
        >
          <div className="relative h-48 overflow-hidden" style={{ background: s.color }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/work/${SERVICE_SHOT[s.id] ?? "flowdesk"}.webp`} alt={`${s.name} example screen`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 opacity-25 mix-blend-multiply" style={{ background: s.color }} />
            <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: s.color, color: s.fg }}>
              {s.short}
            </span>
            <span className="absolute bottom-3 right-4 rounded-full bg-ink/70 px-2.5 py-0.5 font-display text-sm font-bold text-white backdrop-blur-sm">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="p-6 md:p-7">
            <h3 className="font-display text-2xl font-extrabold tracking-tight">{s.name}</h3>
            <p className="mt-2 text-white/65">{s.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{t}</span>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-white/55">{s.weeks}-week build</span>
              <span className="inline-flex items-center gap-1 font-semibold text-lime transition-transform duration-300 group-hover:translate-x-1">
                See details <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
