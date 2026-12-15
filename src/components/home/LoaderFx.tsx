"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Home intro: loader counter overlay + hero title/knot entrance + assorted section reveals. */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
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
    let seen = false;
    try {
      seen = sessionStorage.getItem("seen") === "1";
      sessionStorage.setItem("seen", "1");
    } catch { /* ignore */ }
    const obj = { v: seen ? 30 : 0 };
    const tween = gsap.to(obj, {
      v: 100, duration: seen ? 0.5 : 1.5, ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.v)),
      onComplete: () => {
        const el = root.current;
        if (!el) return;
        const l1 = el.querySelector("#l1");
        const l2 = el.querySelector("#l2");
        gsap.timeline({ onComplete: () => { setGone(true); getLenis()?.start(); } })
          .to(l1, { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
          .to(l2, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "-=.65");
      },
    });
    return () => { tween.kill(); getLenis()?.start(); };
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
    <div id="loader" ref={root} className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-violet" id="l2" />
      <div className="absolute inset-0 bg-ink flex flex-col justify-between p-6 md:p-10" id="l1">
        <div className="font-display font-extrabold text-2xl">SUMAN</div>
        <div className="flex items-end justify-between gap-4">
          <div className="text-white/60 max-w-[12rem]">Loading the good stuff</div>
          <div className="font-display font-extrabold text-[28vw] md:text-[18vw] leading-[.8] text-lime tabular-nums">{count}</div>
        </div>
      </div>
    </div>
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

      // hero entrance (after loader)
      const seen = (() => { try { return sessionStorage.getItem("seen") === "1"; } catch { return false; } })();
      const delay = seen ? 0.5 : 1.9;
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
