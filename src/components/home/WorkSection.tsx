"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HOME_WORK, type CaseStudy } from "@/data/cases";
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
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const scope = useRef<HTMLDivElement>(null);

  const open = (i: number) => setOpenIdx(i);
  const navigate = (d: 1 | -1) =>
    setOpenIdx((cur) =>
      cur === null ? cur : (cur + d + HOME_WORK.length) % HOME_WORK.length,
    );

  // sticky-card scale-down as next card arrives (desktop)
  useEffect(() => {
    if (isCalm() || !scope.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width:768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".scard");
        cards.slice(0, -1).forEach((c, i) => {
          // fromTo: filter must start at brightness(1). A plain to() tweens
          // brightness from 0 (computed filter is "none", no arg to parse),
          // so the card renders near-black early in the scrub, then brightens.
          gsap.fromTo(
            c,
            { filter: "brightness(1)" },
            {
              scale: 0.9 + i * 0.02,
              filter: "brightness(.75)",
              transformOrigin: "center top",
              ease: "none",
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top bottom",
                end: "top 25%",
                scrub: true,
              },
            },
          );
        });
      });
      // Match reference: one staggered tween per .view (not one trigger per mock part)
      gsap.utils.toArray<HTMLElement>(".view").forEach((v) => {
        const mks = v.querySelectorAll(".mk");
        if (mks.length)
          gsap.from(mks, {
            y: 30,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: v, start: "top 80%" },
          });
      });
      gsap.utils.toArray<HTMLElement>(".view .par").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, rotate: -30 },
          {
            y: -30,
            rotate: 40,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest(".view") as HTMLElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });
    }, scope);
    // Reference refreshes ScrollTrigger on window load + fonts ready; without this
    // the .par scrub positions are measured before card art/layout settle and snap.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  const item = openIdx === null ? null : HOME_WORK[openIdx];

  return (
    <div ref={scope}>
      <div id="stack">
        {/* All cards share one sticky top so each card fully covers the
            previous ones. Staggered tops (96/114/132/150) left an 18px
            peek strip of cards 1-3 visible above card 4. */}
        {HOME_WORK.map((w, i) => (
          <article
            key={w.slug}
            className="scard md:sticky mb-6 md:mb-10 rounded-4xl overflow-hidden grid md:grid-cols-2 md:h-120 shadow-2xl shadow-black/20"
            style={{ background: w.color, color: w.fg, top: "96px" }}
          >
            <div className="p-7 md:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="opacity-70">{w.type}</p>
                <h3 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight mt-2">
                  {w.name}
                </h3>
                <p className="mt-4 text-lg max-w-sm">{w.summary}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-4xl">
                    {w.resultNumber}
                  </div>
                  <div className="opacity-70 text-sm">{w.resultLabel}</div>
                </div>
                <Magnetic>
                  <button
                    className="mag rounded-full border-2 border-current px-6 py-3 font-semibold"
                    onClick={() => open(i)}
                  >
                    Read case study
                  </button>
                </Magnetic>
              </div>
            </div>
            <button
              type="button"
              aria-label={`Open ${w.name} case study`}
              data-cur="Open"
              onClick={() => open(i)}
              className="view relative flex items-center justify-center p-8 overflow-hidden min-h-80 text-left w-full"
              style={{ background: "rgba(127,127,127,.18)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={art(i % 2 ? "cube" : "blob")}
                alt=""
                aria-hidden="true"
                width={420}
                height={420}
                className="par absolute -right-8 -top-8 w-40 opacity-90"
              />
              <span className="relative w-full flex justify-center pointer-events-none">
                <Mock kind={w.mockKind} />
              </span>
            </button>
          </article>
        ))}
        {/* Spacer: gives the last sticky card room to stick inside #stack.
            Without it, #stack's bottom edge is card 4's bottom edge, so card 4
            can never stick — it scrolls away instead of settling on the stack
            like cards 1–3, which borrow room from the siblings after them.
            Height = one card (h-120); with the card's mb-10 that's a full
            card-cycle of dwell, matching how cards 1–3 settle. */}
        <div aria-hidden="true" className="hidden md:block h-120" />
      </div>
      <p className="text-sm text-ink/50 mt-4">
        Demo projects and numbers. Swap in your real work.
      </p>
      <CaseModal
        item={item}
        onClose={() => setOpenIdx(null)}
        onNavigate={navigate}
      />
    </div>
  );
}
