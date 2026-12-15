"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Full 1→100 count on every load. Keep in sync with HERO_ENTRANCE_DELAY below. */
const COUNT_DURATION = 1.5;
/** Hero entrance starts just as the count finishes and the panels slide away. */
export const HERO_ENTRANCE_DELAY = 1.9;

/** Home intro: loader counter overlay + hero title/knot entrance + assorted section reveals. */
export function Loader() {
  // Bumped to replay the count when the page is restored from the browser's
  // back/forward cache (bfcache), where JS state — including the loader's
  // `gone` flag — is frozen instead of remounted, so effects alone would
  // never re-run. Remounting via `key` gives each replay fresh state
  // (count starts at 1, panels untransformed) instead of resetting state
  // from inside an effect.
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted || isCalm()) return;
      setRunId((id) => id + 1);
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  // No sessionStorage/"seen" shortcut: every reload, SPA return and
  // bfcache restore mounts a fresh loader and replays the full 1→100 count.
  return <LoaderInner key={runId} />;
}

function LoaderInner() {
  const root = useRef<HTMLDivElement>(null);
  // null until the tween's first tick: the server-rendered / pre-hydration
  // phase is a plain loading screen with no number, so users never see a
  // frozen "1" sitting there while JS/CSS are still loading (slowest in
  // dev, where chunks compile on demand). Counting starts exactly once,
  // when hydration runs the effect, and the number appears at 1.
  const [count, setCount] = useState<number | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (isCalm()) {
      const raf = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(raf);
    }
    // Always resolve the CURRENT lenis at call time (never capture it):
    // across StrictMode remounts and SPA returns the singleton can change
    // between mount and completion, and starting a stale instance leaves
    // the live one stopped forever (wheel scrolling dead after returning home).
    getLenis()?.stop();
    // Fresh mount (or StrictMode's effect re-run): panels must start in
    // place, whatever a previous effect run left behind.
    const el = root.current;
    if (el) gsap.set([el.querySelector("#l1"), el.querySelector("#l2")], { yPercent: 0 });
    let exit: gsap.core.Timeline | undefined;
    const obj = { v: 1 };
    const tween = gsap.to(obj, {
      v: 100, duration: COUNT_DURATION, ease: "power2.inOut",
      onUpdate: () => setCount(Math.min(100, Math.max(1, Math.round(obj.v)))),
      onComplete: () => {
        const el = root.current;
        if (!el) return;
        const l1 = el.querySelector("#l1");
        const l2 = el.querySelector("#l2");
        exit = gsap.timeline({ onComplete: () => { setGone(true); getLenis()?.start(); } })
          .to(l1, { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
          .to(l2, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "-=.65");
      },
    });
    return () => { tween.kill(); exit?.kill(); getLenis()?.start(); };
  }, []);

  // Restart scroll when the loader dismisses. The GSAP timeline callback
  // alone proved unreliable on SPA returns in dev (the callback fired
  // setGone but Lenis stayed stopped), so also drive start() from React
  // state, which is guaranteed to run when `gone` flips.
  useEffect(() => {
    if (gone) getLenis()?.start();
  }, [gone]);

  if (gone) return null;
  return (
    <>
      {/* Critical loader CSS, inline in the HTML stream before the loader
          markup: the bundled stylesheet can arrive after first paint
          (notably in dev), which otherwise flashes the loader as an
          unstyled strip in normal flow. Inline styles apply as soon as
          the parser reaches them. Hex values mirror the @theme colors in
          globals.css (ink/violet/lime); the Tailwind classes below take
          over once the stylesheet loads. The count box reserves its
          height (.8em) so the number appearing at counting-start does
          not shift the layout. */}
      <style>{`
        #loader{position:fixed;inset:0;z-index:100}
        #loader #l1,#loader #l2{position:absolute;inset:0}
        #loader #l2{background:#7e3af2}
        #loader #l1{background:#0d1321;display:flex;flex-direction:column;justify-content:space-between;padding:24px}
        #loader .loader-brand{font-size:24px;font-weight:800}
        #loader .loader-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}
        #loader .loader-msg{color:rgba(255,255,255,.6);max-width:12rem}
        #loader .loader-count{font-size:28vw;line-height:.8;height:.8em;color:#c7ff00;font-variant-numeric:tabular-nums;font-weight:800;text-align:right}
        @media (min-width:768px){#loader #l1{padding:40px}#loader .loader-count{font-size:18vw}}
      `}</style>
      <div id="loader" ref={root} className="fixed inset-0 z-[100]">
        <div className="absolute inset-0 bg-violet" id="l2" />
        <div className="absolute inset-0 bg-ink flex flex-col justify-between p-6 md:p-10" id="l1">
          <div className="loader-brand font-display font-extrabold text-2xl">SUMAN</div>
          <div className="loader-bottom flex items-end justify-between gap-4">
            <div className="loader-msg text-white/60 max-w-[12rem]">Loading the good stuff</div>
            <div className="loader-count font-display font-extrabold text-[28vw] md:text-[18vw] leading-[.8] text-lime tabular-nums">{count ?? ""}</div>
          </div>
        </div>
      </div>
    </>
  );
}

/** Section reveals specific to the home page + hero entrance (runs over #top main). */
export function HomeFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      const from = (t: string, v: gsap.TweenVars) =>
        gsap.from(t, { ...v, scrollTrigger: { trigger: t === ".pop" ? ".pop" : t, start: "top 85%" } });

      // hero entrance (after loader) — the loader always runs the full
      // count, so the delay is the same on every load.
      const delay = HERO_ENTRANCE_DELAY;
      gsap.set("#htitle .c", { yPercent: 115 });
      gsap.to("#htitle .c", { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", delay });
      gsap.from("#knot", { scale: 0.3, rotate: -120, opacity: 0, duration: 1.6, ease: "expo.out", delay });
      gsap.from(".hfade", { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, delay: delay + 0.2, clearProps: "all" });

      gsap.to("#knot", {
        rotate: 160, scale: 1.25, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to("#htitle > span:nth-child(odd)", {
        xPercent: -8, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("#htitle > span:nth-child(2)", {
        xPercent: 8, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });

      from(".exp", { x: 60, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" });
      from(".bar", { scaleY: 0, stagger: 0.1, duration: 1.2, ease: "expo.out" });
      gsap.utils.toArray<HTMLElement>(".pop").forEach((el, i) => {
        gsap.from(el, {
          y: 120, rotate: [-8, 3, 9][i] ?? 0, opacity: 0, duration: 1.1, ease: "back.out(1.4)",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".tick").forEach((el) => {
        gsap.from(el, { scale: 0, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: "#cmp", start: "top 82%" } });
      });
    }, scope);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);
  return null;
}

/**
 * Contact knot scrub animation. Must mount AFTER ProcessPin in the tree:
 * the reference creates the pinned process (and its pin-spacer, which shifts
 * #contact down the page) before creating this tween, so the trigger's
 * start/end positions are measured against the final layout. Creating it
 * earlier made the animation finish before the knot scrolled into view.
 */
export function CtaKnotFx() {
  useEffect(() => {
    if (isCalm()) return;
    const ctx = gsap.context(() => {
      gsap.from("#ctaknot", {
        rotate: -180, scale: 0.4, ease: "none",
        scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom bottom", scrub: 1 },
      });
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);
  return null;
}
