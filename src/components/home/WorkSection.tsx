"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOME_WORK, type CaseStudy } from "@/data/cases";
import { WORK_SECTION } from "@/data/home";
import Mock from "@/components/Mock";
import { isCalm, startScroll, stopScroll } from "@/lib/scroll";
import { useToast } from "@/components/chrome/Toast";

gsap.registerPlugin(ScrollTrigger);

export function CaseModal({
  item,
  onClose,
  onNavigate,
  variant = "mock",
}: {
  item: CaseStudy | null;
  onClose: () => void;
  onNavigate?: (dir: 1 | -1) => void;
  variant?: "mock" | "shot";
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const toast = useToast();
  void toast;

  useEffect(() => {
    if (!item) return;
    lastFocus.current = document.activeElement;
    stopScroll();
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate?.(1);
      if (e.key === "ArrowLeft") onNavigate?.(-1);
      if (e.key === "Tab") {
        const modal = document.getElementById("modal");
        const f = modal
          ? Array.from(modal.querySelectorAll<HTMLElement>("button, a[href]"))
          : [];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      startScroll();
      (lastFocus.current as HTMLElement | null)?.focus?.({
        preventScroll: true,
      });
    };
  }, [item, onClose, onNavigate]);

  return (
    <div
      id="modal"
      className={`fixed inset-0 z-75 bg-paper text-ink overflow-y-auto ${item ? "on" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mtitle"
      data-lenis-prevent
    >
      <div className="wrap py-8">
        <div className="flex flex-wrap gap-3 justify-between">
          <button
            ref={closeRef}
            onClick={onClose}
            className="rounded-full bg-ink text-white px-6 py-3"
          >
            Close
          </button>
          {onNavigate && item && (
            <div className="flex gap-2">
              <button
                onClick={() => onNavigate(-1)}
                className="rounded-full border border-ink/30 px-5 py-3"
              >
                Previous
              </button>
              <button
                onClick={() => onNavigate(1)}
                className="rounded-full bg-accent px-5 py-3 font-semibold"
              >
                Next project
              </button>
            </div>
          )}
        </div>
        {item && (
          <div id="mbody">
            <h2 id="mtitle" className="h2 mt-10">
              {item.name}
            </h2>
            <p className="text-xl text-accent-soft mt-3">
              {item.type}
              {item.year ? `, ${item.year}` : ""}
            </p>
            {variant === "shot" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/work/${item.slug}.webp`}
                alt={`${item.name} screen`}
                className="w-full rounded-4xl mt-10 shadow-2xl"
              />
            ) : (
              <div
                className="mt-10 rounded-4xl p-8 md:p-16 flex justify-center"
                style={{ background: item.color, color: item.fg }}
              >
                <Mock kind={item.mockKind} />
              </div>
            )}
            <div className="grid md:grid-cols-3 gap-8 mt-12 pb-16">
              {(
                [
                  ["The problem", item.problem],
                  ["What I built", item.built],
                  ["The result", `${item.resultNumber} ${item.resultLabel}`],
                ] as const
              ).map(([h, t]) => (
                <div key={h} className="border-t-2 border-ink pt-5">
                  <h3 className="font-display font-bold text-2xl">{h}</h3>
                  <p className="mt-3 text-body">{t}</p>
                </div>
              ))}
            </div>
            {variant === "shot" && (
              <div className="flex flex-wrap gap-2 mt-10">
                {item.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-ink px-4 py-1.5 text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div className="pb-16 mt-10">
              <Link
                href={`/case-study/${item.slug}`}
                onClick={onClose}
                className="inline-block rounded-full bg-ink text-white font-semibold px-8 py-4"
              >
                Read full case study
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WorkPreview({ kind }: { kind: CaseStudy["mockKind"] }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    const fit = fitRef.current;
    if (!frame || !fit) return;
    const measure = () => {
      const mock = fit.firstElementChild as HTMLElement | null;
      if (!mock) return;
      const naturalWidth = mock.offsetWidth;
      const naturalHeight = mock.offsetHeight;
      if (!naturalWidth || !naturalHeight) return;
      const styles = getComputedStyle(frame);
      const padX =
        parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
      const availableWidth = frame.clientWidth - padX - 24;
      const availableHeight = frame.clientHeight - 24;
      setScale(
        Math.min(
          1,
          availableWidth / naturalWidth,
          availableHeight / naturalHeight,
        ),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(fit);
    const mock = fit.firstElementChild;
    if (mock) observer.observe(mock);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [kind]);

  return (
    <div
      ref={frameRef}
      className="view flex h-[180px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-4 sm:h-[200px] lg:h-[220px]"
    >
      <div className="flex w-full max-w-sm justify-center">
        <div
          ref={fitRef}
          className="flex w-full origin-center justify-center"
          style={{ transform: `scale(${scale})` }}
        >
          <Mock kind={kind} />
        </div>
      </div>
    </div>
  );
}

export default function WorkSection() {
  const scope = useRef<HTMLDivElement>(null);

  // Simple staggered reveal on enter only — no scrub or dimming.
  // Guarded by isCalm() so prefers-reduced-motion users see static cards.
  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".scard");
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
    <div ref={scope}>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {HOME_WORK.map((w) => (
          <article
            key={w.slug}
            className="scard flex flex-col gap-5 rounded-4xl border border-white/10 bg-panel p-5 text-white shadow-xl shadow-black/20 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-white/30 md:p-6"
          >
            <WorkPreview kind={w.mockKind} />
            <div className="flex flex-1 flex-col gap-4">
              <div>
                <p className="text-sm text-body">
                  {w.category} · {w.year}
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight">
                  {w.name}
                </h3>
              </div>
              <div>
                <div className="font-display text-7xl leading-none font-extrabold text-accent sm:text-8xl">
                  {w.resultNumber}
                </div>
                <div className="mt-2 text-sm text-body">{w.resultLabel}</div>
              </div>
              <p className="line-clamp-2 text-body">
                <span className="font-semibold text-body">
                  {WORK_SECTION.problemLabel}:{" "}
                </span>
                {w.problem}
              </p>
              <div className="flex flex-nowrap gap-2 overflow-x-auto -mb-1 pb-1 scrollbar-hide">
                {w.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 px-3 py-1 text-sm text-body whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-3 pt-2">
                {w.liveUrl && (
                  <a
                    href={w.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block min-h-[44px] rounded-full bg-accent px-6 py-3 font-semibold text-ink"
                  >
                    {WORK_SECTION.liveProjectLabel}
                  </a>
                )}
                <Link
                  href={`/case-study/${w.slug}`}
                  className="inline-block min-h-[44px] rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-white/60"
                >
                  {WORK_SECTION.readCaseStudyLabel}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-body-paper">{WORK_SECTION.disclaimer}</p>
    </div>
  );
}

