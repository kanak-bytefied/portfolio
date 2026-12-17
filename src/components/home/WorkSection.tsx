"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOME_WORK, type CaseStudy } from "@/data/cases";
import { WORK_SECTION } from "@/data/home";
import { art } from "@/data/site";
import Mock from "@/components/Mock";
import { Magnetic } from "@/components/motion/FloatArt";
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
                className="rounded-full bg-lime px-5 py-3 font-semibold"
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
            <p className="text-xl text-violet mt-3">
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
                  <p className="mt-3 text-ink/70">{t}</p>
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

export default function WorkSection() {
  const scope = useRef<HTMLDivElement>(null);

  // Simple reveal on enter only — no dimming, scaling or scrub effects.
  // Guarded by isCalm() so prefers-reduced-motion users see static cards.
  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".scard").forEach((card) => {
        gsap.from(card, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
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
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {HOME_WORK.map((w, i) => (
          <article
            key={w.slug}
            className="scard rounded-4xl overflow-hidden flex flex-col shadow-2xl shadow-black/20"
            style={{ background: w.color, color: w.fg }}
          >
            <div
              className="view relative flex items-center justify-center p-8 overflow-hidden min-h-72"
              style={{ background: "rgba(127,127,127,.18)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={art(i % 2 ? "cube" : "blob")}
                alt=""
                aria-hidden="true"
                width={420}
                height={420}
                className="absolute -right-8 -top-8 w-40 opacity-90"
              />
              <span className="relative w-full flex justify-center">
                <Mock kind={w.mockKind} />
              </span>
            </div>
            <div className="p-7 md:p-8 flex flex-col gap-5 flex-1">
              <div>
                <p className="opacity-70 text-sm font-semibold">
                  {w.category} · {w.year}
                </p>
                <h3 className="font-display font-extrabold text-4xl lg:text-5xl tracking-tight mt-2">
                  {w.name}
                </h3>
              </div>
              <p className="text-base md:text-lg">
                <span className="font-semibold">
                  {WORK_SECTION.problemLabel}:{" "}
                </span>
                {w.problem}
              </p>
              <div>
                <div className="font-display font-extrabold text-5xl md:text-6xl leading-none">
                  {w.resultNumber}
                </div>
                <div className="opacity-70 mt-1">{w.resultLabel}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {w.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-current px-3 py-1 text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-auto pt-2">
                {w.liveUrl && (
                  <Magnetic>
                    <a
                      href={w.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mag inline-block rounded-full px-6 py-3 font-semibold"
                      style={{ background: w.fg, color: w.color }}
                    >
                      {WORK_SECTION.liveProjectLabel}
                    </a>
                  </Magnetic>
                )}
                <Magnetic>
                  <Link
                    href={`/case-study/${w.slug}`}
                    className="mag inline-block rounded-full border-2 border-current px-6 py-3 font-semibold"
                  >
                    {WORK_SECTION.readCaseStudyLabel}
                  </Link>
                </Magnetic>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="text-sm text-ink/50 mt-4">{WORK_SECTION.disclaimer}</p>
    </div>
  );
}
