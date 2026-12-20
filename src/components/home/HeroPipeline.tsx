"use client";

/**
 * Hero right-column "lead-pipeline" card, ported from the prototype
 * (reference/index.html #plist): a pulse dot travels the connector line
 * between step cards while each step cycles idle -> active (typing stat)
 * -> done (check), and the footer timer counts up to the total. The loop
 * runs only while the card is on screen; under reduced motion it rests
 * in the all-done state. Step copy comes from HERO_PIPELINE data.
 */
import { useEffect, useRef } from "react";
import {
  LuDatabase,
  LuGauge,
  LuInbox,
  LuSend,
  LuSparkles,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { HERO_PIPELINE } from "@/data/home";
import { useIsActive } from "@/components/motion/useIsActive";
import { isCalm } from "@/lib/scroll";

const CHECK_PATH = "M5 12.5l4.5 4.5L19 7.5";

const STEP_ICONS: Record<string, IconType> = {
  form: LuInbox,
  read: LuSparkles,
  score: LuGauge,
  crm: LuDatabase,
  reply: LuSend,
};

export default function HeroPipeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const secRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<Array<HTMLLIElement | null>>([]);
  const enabled = useIsActive(rootRef);
  const { steps, footer } = HERO_PIPELINE;
  const totalSec = footer.value;

  useEffect(() => {
    const list = listRef.current;
    const pulse = pulseRef.current;
    const sec = secRef.current;
    const nodes = nodeRefs.current.filter(
      (n): n is HTMLLIElement => Boolean(n),
    );
    if (!list || !pulse || !sec || !nodes.length) return;
    const pulseEl: HTMLSpanElement = pulse;
    const secEl: HTMLSpanElement = sec;

    const setAll = (state: string) => {
      nodes.forEach((n) => {
        n.dataset.state = state;
      });
    };
    // Reduced motion: rest in the completed state, no loop.
    if (isCalm()) {
      setAll("done");
      sec.textContent = totalSec.toFixed(1);
      return;
    }
    if (!enabled) return;

    const STEP = 0.9;
    const N = nodes.length;
    const RUN = STEP * N;
    const HOLD = 1.8;
    const GAP = 0.5;
    const CYCLE = RUN + HOLD + GAP;
    const ACT = 0.62;

    let centers: number[] = [];
    const measure = () => {
      if (!list.offsetParent) {
        centers = [];
        return;
      }
      centers = nodes.map((n) => {
        const ic = n.querySelector<HTMLElement>(".pico");
        return ic
          ? n.offsetTop + ic.offsetTop + ic.offsetHeight / 2 - 3.5
          : 0;
      });
    };
    const setState = (i: number, s: string) => {
      const node = nodes[i];
      if (node && node.dataset.state !== s) node.dataset.state = s;
    };
    const ease = (x: number) =>
      x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

    function renderPipe(t: number) {
      if (t >= RUN + HOLD) {
        for (let i = 0; i < N; i++) setState(i, "idle");
        pulseEl.style.opacity = "0";
        secEl.textContent = "0.0";
        return;
      }
      const k = t < RUN ? Math.floor(t / STEP) : N;
      const u = t < RUN ? (t - k * STEP) / STEP : 1;
      for (let i = 0; i < N; i++)
        setState(
          i,
          i < k ? "done" : i === k ? (u < ACT ? "active" : "done") : "idle",
        );
      // Pulse dot rides the connector between step centers.
      if (centers.length) {
        if (k < N - 1 && u >= ACT) {
          const y =
            centers[k] +
            (centers[k + 1] - centers[k]) *
              ease((u - ACT) / (1 - ACT));
          pulseEl.style.transform = `translateY(${y}px)`;
          pulseEl.style.opacity = "1";
        } else {
          pulseEl.style.opacity = "0";
        }
      }
      secEl.textContent = (Math.min(t / RUN, 1) * totalSec).toFixed(1);
    }

    setAll("idle");
    sec.textContent = "0.0";
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize, { passive: true });
    document.fonts?.ready.then(measure).catch(() => undefined);

    let raf = 0;
    let last: number | null = null;
    let t = 0;
    const loop = (now: number) => {
      if (last !== null) t = (t + Math.min(0.1, (now - last) / 1000)) % CYCLE;
      last = now;
      renderPipe(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled, totalSec]);

  return (
    <div ref={rootRef} className="relative isolate">
      <div
        className="glow-bg hidden lg:block"
        style={{ right: "-120px", top: "-60px" }}
        aria-hidden="true"
      />
      <div className="pcard relative p-5 xl:p-6">
        <div className="mb-5 flex items-center justify-between px-1">
          <p className="text-[15px] font-medium text-white">
            {HERO_PIPELINE.title}
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[.10] px-3 py-1 text-[14px] font-medium text-white">
            <span className="pipe-dot" aria-hidden="true" />
            {HERO_PIPELINE.status}
          </span>
        </div>
        <div className="plist" ref={listRef}>
          <span className="pline" aria-hidden="true" />
          <span className="ppulse" ref={pulseRef} aria-hidden="true" />
          <ol aria-label="Lead pipeline steps">
            {steps.map((step, i) => {
              const Icon = STEP_ICONS[step.id] ?? LuInbox;
              return (
                <li
                  key={step.id}
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  className="pnode"
                  data-state="done"
                >
                  <span className="pico" aria-hidden="true">
                    <span className="n">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <svg
                      className="c"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={CHECK_PATH} />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="ptitle">{step.label}</p>
                    <p className="pstat">
                      <span className="w">Waiting</span>
                      <span className="l">{step.detail}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mt-5 border-t border-white/[.08] px-1 pt-4 text-[15px] text-body">
          {footer.prefix}{" "}
          <span className="font-semibold text-accent tabular-nums">
            <span ref={secRef}>{footer.value.toFixed(1)}</span> {footer.unit}
          </span>
          . {footer.suffix}
        </p>
      </div>
    </div>
  );
}
