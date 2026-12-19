"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowIcon, ArrowUpRightIcon, CheckIcon } from "@/components/icons";
import { useReveal } from "@/components/motion/useReveal";
import { isCalm } from "@/lib/scroll";
import { WORK_PRODUCTS, WORK_SECTION, WORK_SHOWCASE_SECTION } from "@/data/home";
import type { WorkProduct } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

function resultText(r: WorkProduct["result"]) {
  return (r.pre || "") + r.n.toFixed(r.dec || 0) + (r.suf || "");
}

/** Prototype countUp: cubic-out, decimals via toLocaleString, pre/suf kept. */
function fmt(el: HTMLElement, v: number) {
  const dec = +(el.dataset.wcDec || 0);
  const num = v.toLocaleString("en-US", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
  el.textContent = (el.dataset.wcPre || "") + num + (el.dataset.wcSuf || "");
}

function countUp(el: HTMLElement, dur?: number) {
  const to = parseFloat(el.dataset.wcN || "0");
  if (isCalm()) {
    fmt(el, to);
    return;
  }
  const t0 = performance.now();
  const d = dur || 1400;
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / d);
    fmt(el, to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  fmt(el, 0);
  requestAnimationFrame(step);
}

/** Prototype playOnce: re-add .run to replay CSS animations. */
function playOnce(root: HTMLElement | null) {
  if (!root || isCalm()) return;
  root.classList.remove("run");
  void root.offsetWidth;
  root.classList.add("run");
}

function countAll(root: HTMLElement | null, dur?: number) {
  if (!root) return;
  root.querySelectorAll<HTMLElement>("[data-wc-n]").forEach((el) => countUp(el, dur));
}

function frameBar(url: string) {
  return (
    <div className="frame-bar flex items-center gap-[7px] border-b border-white/[.08] px-4 py-3" aria-hidden="true">
      <span className="h-2.5 w-2.5 flex-none rounded-full bg-white/14" />
      <span className="h-2.5 w-2.5 flex-none rounded-full bg-white/14" />
      <span className="h-2.5 w-2.5 flex-none rounded-full bg-white/14" />
      <p className="frame-url ml-[10px] min-w-0 flex-1 truncate whitespace-nowrap rounded-full bg-white/5 px-3 py-[3px] text-[14px] text-body">
        {url}
      </p>
    </div>
  );
}

function mtag(label: string, dot = false) {
  return (
    <span className="mtag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[14px] font-medium text-[#ffd3b0]">
      {dot ? <span className="pdot h-2 w-2 flex-none rounded-full bg-accent" /> : null}
      {label}
    </span>
  );
}

function MockChat() {
  return (
    <div className="mock flex min-h-[300px] flex-col justify-center p-[22px] md:p-[28px_32px]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-[15px] font-semibold text-white">Support inbox</p>
        {mtag("AI agent on", true)}
      </div>
      <div className="c-in bub bub-in max-w-[86%] rounded-[16px] border border-white/[.08] bg-white/6 px-[14px] py-3 text-[15px] leading-[1.45] text-white [border-bottom-left-radius:6px]">
        Hi, where is my order #4821? It was meant to arrive Monday.
      </div>
      <div className="relative mt-3 flex justify-end">
        <div className="c-typing absolute right-0 top-0 flex gap-[5px] rounded-[16px] border border-white/[.08] bg-white/6 px-4 py-[14px] opacity-0" aria-hidden="true">
          <i className="h-[7px] w-[7px] rounded-full bg-body" />
          <i className="h-[7px] w-[7px] rounded-full bg-body" />
          <i className="h-[7px] w-[7px] rounded-full bg-body" />
        </div>
        <div className="c-reply bub bub-ai max-w-[86%] rounded-[16px] border border-accent/35 bg-accent/10 px-[14px] py-3 text-[15px] leading-[1.45] text-white [border-bottom-right-radius:6px]">
          It shipped today with UPS and arrives Thursday. Here is your tracking link.
        </div>
      </div>
      <p className="c-ok mt-3 flex items-center justify-end gap-2 text-[14px] text-white">
        <CheckIcon className="h-4 w-4 shrink-0 text-accent" />
        Approved by a person · sent in 38 s
      </p>
    </div>
  );
}

function MockChart() {
  const bars = [38, 52, 45, 61, 57, 70, 82, 100];
  return (
    <div className="mock flex min-h-[300px] flex-col justify-center p-[22px] md:p-[28px_32px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="ml text-[14px] text-body">Revenue this month</p>
          <p className="tnum mt-1 font-display text-[34px] font-extrabold leading-none text-white tabular-nums" data-wc-manual data-wc-n={48200} data-wc-pre="$" data-wc-dec={0}>
            $48,200
          </p>
        </div>
        {mtag("+18% vs last month")}
      </div>
      <div className="bars mt-6 flex h-[140px] items-end gap-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`bar min-w-0 flex-1 rounded-t-[6px] rounded-b-[2px] bg-white/16 ${i === 7 ? "hi bg-accent" : ""}`}
            style={{ "--i": i, height: `${h}%` } as React.CSSProperties}
          />
        ))}
      </div>
      <p className="ml mt-4 text-[14px] text-body">Synced from Stripe, bank and CRM</p>
    </div>
  );
}

function MockShop() {
  const items: Array<[string, string, string]> = [
    ["Linen throw", "#E8C9A8", "68.00"],
    ["Ceramic mug set", "#A9C5D9", "54.00"],
    ["Oak serving tray", "#C9A27A", "64.00"],
  ];
  return (
    <div className="mock flex min-h-[300px] flex-col justify-center p-[22px] md:p-[28px_32px]">
      <p className="text-[15px] font-semibold text-white">Your cart</p>
      <ul className="mt-3">
        {items.map((it, i) => (
          <li
            key={i}
            className="s-item flex items-center gap-3 rounded-[14px] border border-white/[.08] bg-white/4 px-3 py-[10px] [&+&]:mt-2"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="sw h-9 w-9 flex-none rounded-[10px]" style={{ background: it[1] }} />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] text-white">{it[0]}</span>
              <span className="ml block text-[14px] text-body">Qty 1</span>
            </span>
            <span className="tnum text-[15px] text-white tabular-nums">${it[2]}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-white/[.08] pt-3">
        <span className="ml text-[14px] text-body">Total</span>
        <span className="tnum font-display text-[22px] font-extrabold leading-none text-white tabular-nums" data-wc-manual data-wc-n={186} data-wc-pre="$" data-wc-dec={2}>
          $186.00
        </span>
      </div>
      <div className="s-pay mt-3 flex h-11 items-center justify-center rounded-full bg-accent text-[15px] font-semibold text-ink">
        Pay $186.00
      </div>
    </div>
  );
}

function MockFlow() {
  const nodes = ["Form", "AI read", "Score 92", "CRM", "Reply"];
  return (
    <div className="mock flex min-h-[300px] flex-col justify-center p-[22px] md:p-[28px_32px]">
      <p className="ml text-[14px] text-body">New lead from the website form</p>
      <div className="flow mt-4 flex flex-wrap items-center gap-x-[6px] gap-y-[10px]">
        {nodes.map((n, i) => (
          <span key={n}>
            {i ? (
              <span className="f-arr inline-flex text-white/35">
                <ArrowIcon className="h-[14px] w-[14px]" />
              </span>
            ) : null}
            <span
              className="f-node inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-accent bg-accent/10 px-[14px] text-[14px] font-semibold text-white"
              style={{ "--i": i, boxShadow: "0 0 20px -8px rgba(255,122,26,0.7)" } as React.CSSProperties}
            >
              <span className="fd h-[7px] w-[7px] rounded-full bg-accent" />
              {n}
            </span>
          </span>
        ))}
      </div>
      <div className="f-done mt-6 rounded-2xl border border-white/[.08] bg-white/[.03] p-4">
        <p className="text-[15px] font-semibold text-white">
          Lead answered in <span className="text-accent">4.2 s</span>
        </p>
        <div className="f-log mt-2 grid gap-[6px] text-[14px] text-body">
          <span>09:14:02 · Form received</span>
          <span>09:14:04 · Deal created in HubSpot</span>
          <span>09:14:06 · Reply sent, sales pinged</span>
        </div>
      </div>
    </div>
  );
}

function MockBody({ p }: { p: WorkProduct }) {
  if (p.mock === "chat") return <MockChat />;
  if (p.mock === "chart") return <MockChart />;
  if (p.mock === "shop") return <MockShop />;
  return <MockFlow />;
}

function Frame({ p }: { p: WorkProduct }) {
  return (
    <div className="frame overflow-hidden rounded-[24px] border border-white/[.08] bg-panel text-white">
      {frameBar(p.url)}
      <div className="frame-body">
        <MockBody p={p} />
      </div>
    </div>
  );
}

function metaRow(p: WorkProduct) {
  const rows: Array<[string, string]> = [
    ["Industry", p.ind],
    ["Timeline", p.time],
    ["Scope", p.scope],
  ];
  return (
    <dl className="grid grid-cols-3 overflow-hidden rounded-2xl border border-ink/10 bg-white">
      {rows.map((m, i) => (
        <div key={m[0]} className={`px-3 py-3 sm:px-4 ${i ? "border-l border-ink/10" : ""}`}>
          <dt className="text-[14px] text-body-paper">{m[0]}</dt>
          <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">{m[1]}</dd>
        </div>
      ))}
    </dl>
  );
}

function stackRow(p: WorkProduct) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p className="plabel w-14 flex-none text-[14px] font-semibold uppercase tracking-[0.12em] text-body-paper">Stack</p>
      <ul className="flex flex-wrap gap-2" aria-label="Stack">
        {p.stack.map((s) => (
          <li key={s} className="chip chip-p inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 bg-white px-3 py-1 text-[14px] font-medium leading-[1.2] text-ink">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function btnRow(p: WorkProduct) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#"
        className="btn btn-ghost-p btn-sm inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/[.22] bg-transparent px-[18px] text-[15px] font-semibold leading-none text-ink no-underline"
        aria-label={`Live project for ${p.name}`}
      >
        {WORK_SECTION.liveProjectLabel}{" "}
        <ArrowUpRightIcon className="h-[14px] w-[14px]" aria-hidden="true" />
        <span className="sr-only"> for {p.name}</span>
      </a>
      <a
        href="#"
        className="btn btn-ink btn-sm inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-[18px] text-[15px] font-semibold leading-none text-white"
        aria-label={`Read case study for ${p.name}`}
      >
        {WORK_SECTION.readCaseStudyLabel}{" "}
        <span className="arr" aria-hidden="true">
          <ArrowIcon className="h-[14px] w-[14px]" />
        </span>
      </a>
    </div>
  );
}

function wpanelContent(p: WorkProduct) {
  const r = p.result;
  return (
    <>
      <div className="mt-5">{metaRow(p)}</div>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <p
            className="tnum h-display text-[80px] leading-[.95] text-accent-ink tabular-nums font-display font-extrabold tracking-[-0.035em]"
            data-wc-manual
            data-wc-n={r.n}
            data-wc-pre={r.pre || ""}
            data-wc-suf={r.suf || ""}
            data-wc-dec={r.dec || 0}
          >
            {resultText(r)}
          </p>
          <p className="mt-2 text-[16px] font-medium text-ink">{r.label}</p>
        </div>
        <div>
          <p className="plabel text-[14px] font-semibold uppercase tracking-[0.12em] text-body-paper">The problem</p>
          <p className="mt-2 text-[16px] text-ink">{p.problem}</p>
          <blockquote className="mt-4 border-l-2 border-accent pl-4 text-[16px] italic text-ink">
            <span className="wq">{p.quote}</span>
            <span className="mt-1 block text-[14px] not-italic text-body-paper">{p.by}</span>
          </blockquote>
        </div>
      </div>
      <div className="mt-6 border-t border-ink/10 pt-5">{stackRow(p)}</div>
      <div className="mt-4 border-t border-ink/10 pt-4">{btnRow(p)}</div>
    </>
  );
}

export default function WorkShowcase() {
  const scope = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const panelsRef = useRef<Array<HTMLDivElement | null>>([]);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prevActive = useRef(active);
  const mounted = useRef(false);

  useReveal(scope, ".wrv", { stagger: 0.08 });

  useEffect(() => {
    const h = scope.current?.querySelector("#work-h");
    if (!h || isCalm()) return;
    const span = h.querySelector("span");
    if (!span) return;
    const ctx = gsap.context(() => {
      gsap.from(span, {
        yPercent: 108,
        duration: 0.7,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: { trigger: h, start: "top 85%", once: true },
      });
    }, scope.current ?? undefined);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      prevActive.current = active;
      return;
    }
    if (active === prevActive.current) return;
    prevActive.current = active;
    runPanel(active);
  }, [active]);

  function runPanel(i: number) {
    const panel = panelsRef.current[i];
    if (!panel) return;
    playOnce(panel.querySelector(".mock"));
    countAll(panel, 1300);
  }

  function activate(i: number, focus = false) {
    if (i === active) {
      if (focus) tabsRef.current[i]?.focus();
      return;
    }
    activeRef.current = i;
    setActive(i);
    if (focus) tabsRef.current[i]?.focus();
  }

  useEffect(() => {
    if (typeof window === "undefined" || isCalm()) return;
    const stage = stageRef.current;
    if (!stage) return;
    let stageDone = false;
    const stageIO = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || stageDone) return;
        stageDone = true;
        runPanel(activeRef.current);
        stageIO.disconnect();
      },
      { threshold: 0.35 },
    );
    stageIO.observe(stage);
    const mobs = Array.from(document.querySelectorAll("#wmobile .wmock"));
    const mobIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          playOnce(en.target.querySelector(".mock"));
          countAll(en.target as HTMLElement, 1300);
          mobIO.unobserve(en.target);
        });
      },
      { threshold: 0.45 },
    );
    mobs.forEach((el) => mobIO.observe(el));
    const counters = Array.from(
      document.querySelectorAll("#wmobile [data-wc-n]:not([data-wc-manual])"),
    );
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          countUp(en.target as HTMLElement);
          countIO.unobserve(en.target);
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach((el) => countIO.observe(el));
    return () => {
      stageIO.disconnect();
      mobIO.disconnect();
      countIO.disconnect();
    };
  }, []);

  return (
    <section
      id="work"
      aria-labelledby="work-h"
      className="on-paper wsec bg-paper text-ink py-16 md:py-28"
      ref={scope}
    >
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[760px]">
            <h2 id="work-h" className="h2 overflow-hidden pb-[0.1em] -mb-[0.1em] tracking-[-0.035em]">
              <span className="block">{WORK_SHOWCASE_SECTION.heading}</span>
            </h2>
            <p className="wrv mt-4 max-w-[560px] text-[17px] text-body-paper">
              {WORK_SHOWCASE_SECTION.subtext}
            </p>
          </div>
          <Link
            href={WORK_SECTION.linkHref}
            className="wrv tlink inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[15px] font-semibold text-body-paper hover:text-ink"
          >
            {WORK_SECTION.linkLabel}{" "}
            <span className="arr" aria-hidden="true">
              <ArrowIcon className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <div className="mt-10 hidden gap-8 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              className="wrv wtabs flex flex-col gap-2"
              role="tablist"
              aria-label="Projects"
              aria-orientation="vertical"
              id="wtabs"
            >
              {WORK_PRODUCTS.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  role="tab"
                  id={`wt-${i}`}
                  aria-controls={`wp-${i}`}
                  aria-selected={i === active}
                  tabIndex={i === active ? 0 : -1}
                  ref={(el) => {
                    tabsRef.current[i] = el;
                  }}
                  className="wtab grid w-full cursor-pointer rounded-[20px] border border-transparent bg-transparent p-[18px_20px] text-left hover:bg-white/60 aria-selected:border-accent aria-selected:bg-white aria-selected:shadow-[0_12px_32px_-18px_rgb(3_7_25/0.22)]"
                  style={{ gridTemplateColumns: "1fr auto", gap: "4px 16px" } as React.CSSProperties}
                  onClick={() => activate(i)}
                  onFocus={() => activate(i)}
                  onMouseEnter={() => activate(i)}
                  onKeyDown={(e) => {
                    const k = e.key;
                    let n: number | null = null;
                    if (k === "ArrowDown" || k === "ArrowRight") n = (i + 1) % WORK_PRODUCTS.length;
                    else if (k === "ArrowUp" || k === "ArrowLeft") n = (i - 1 + WORK_PRODUCTS.length) % WORK_PRODUCTS.length;
                    else if (k === "Home") n = 0;
                    else if (k === "End") n = WORK_PRODUCTS.length - 1;
                    if (n !== null) {
                      e.preventDefault();
                      activate(n, true);
                    }
                  }}
                >
                  <span className="nm font-display text-[20px] font-bold tracking-[-0.02em] text-ink leading-[1.25]">{p.name}</span>
                  <span className="rs tabular-nums row-span-2 col-start-2 row-start-1 font-display text-[22px] font-extrabold text-accent-ink">{p.short}</span>
                  <span className="mt col-start-1 row-start-2 text-[14px] text-body-paper">{p.cat} · {p.year}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="wrv wstage" id="wstage" ref={stageRef} style={{ "--d": "80ms" } as React.CSSProperties}>
              {WORK_PRODUCTS.map((p, i) => (
                <div
                  key={p.name}
                  role="tabpanel"
                  id={`wp-${i}`}
                  aria-labelledby={`wt-${i}`}
                  tabIndex={0}
                  ref={(el) => {
                    panelsRef.current[i] = el;
                  }}
                  className={`wpanel ${i === active ? "on" : ""}`}
                >
                  <Frame p={p} />
                  {wpanelContent(p)}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:hidden" id="wmobile">
          {WORK_PRODUCTS.map((p) => (
            <article key={p.name} className="wrv card-l rounded-[24px] border border-ink/10 bg-white p-3 text-ink" style={{ boxShadow: "0 1px 2px rgba(3,7,25,.04), 0 12px 32px -18px rgba(3,7,25,.18)" } as React.CSSProperties}>
              <div className="wmock">
                <Frame p={p} />
              </div>
              <div className="px-2 pb-2 pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[22px] font-bold tracking-tight">{p.name}</h3>
                  <p className="shrink-0 text-[14px] text-body-paper">{p.cat} · {p.year}</p>
                </div>
                <div className="mt-4">{metaRow(p)}</div>
                <p
                  className="tnum h-display mt-4 text-[64px] leading-none text-accent-ink tabular-nums font-display font-extrabold tracking-[-0.035em]"
                  data-wc-n={p.result.n}
                  data-wc-pre={p.result.pre || ""}
                  data-wc-suf={p.result.suf || ""}
                  data-wc-dec={p.result.dec || 0}
                >
                  {resultText(p.result)}
                </p>
                <p className="mt-1 text-[16px] font-medium">{p.result.label}</p>
                <p className="mt-3 text-[16px] text-body-paper">{p.problem}</p>
                <div className="mt-5 border-t border-ink/10 pt-4">{stackRow(p)}</div>
                <div className="mt-4 border-t border-ink/10 pt-4">{btnRow(p)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
