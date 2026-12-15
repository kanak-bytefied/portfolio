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

/** Services page hero entrance + continuous orbit + scroll-linked core rotation. */
export function ServicesHeroFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      // --- entrance timeline (mirrors reference) ---
      // The loader runs on home only; services page has no loader, so we start
      // after a short delay to let the page paint.
      const delay = 0.15;
      gsap.set("#htitle .c", { yPercent: 115 });
      gsap.set("#core", { scale: 0, rotate: -180 });
      gsap.set(".orbit", { scale: 0.4, autoAlpha: 0 });
      gsap.set(".moon", { autoAlpha: 0 });
      gsap.set(".hfade", { y: 30, autoAlpha: 0 });

      gsap.timeline({ delay })
        .to("#curtain", { y: "-100%", duration: 0.8, ease: "expo.inOut" })
        .from("#htitle .c", { yPercent: 115, duration: 1.1, stagger: 0.08, ease: "expo.out" }, "-=.3")
        .from("#core", { scale: 0, rotate: -180, duration: 1.4, ease: "expo.out" }, "<")
        .from(".orbit", { scale: 0.4, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "<")
        .from(".moon", { autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "<.2")
        .from(".hfade", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, "<");

      // --- continuous orbit of moon chips (gsap.ticker) ---
      // Mirrors reference: orbit radius alternates, speed eases toward 1 when not hovered.
      let spin = 0;
      let speed = 1;
      let hover = false;
      const moonsEl = document.getElementById("moons");
      const systemEl = document.getElementById("system");
      if (moonsEl && systemEl) {
        moonsEl.addEventListener("pointerenter", () => { hover = true; });
        moonsEl.addEventListener("pointerleave", () => { hover = false; });
      }
      const ticker = (t: number, dt: number) => {
        speed += ((hover ? 0 : 1) - speed) * 0.08;
        const lenis = getLenis();
        const vel = lenis ? (lenis as { velocity?: number }).velocity ?? 0 : 0;
        spin += dt * 0.00018 * speed * (1 + Math.abs(vel) * 0.15);
        const R = systemEl?.offsetWidth || 520;
        const moons = moonsEl?.querySelectorAll(".moon");
        moons?.forEach((m: Element, i: number) => {
          const a = spin + (i / 6) * Math.PI * 2;
          const r = R * (i % 2 ? 0.34 : 0.45);
          (m as HTMLElement).style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px)`;
        });
        // floating art elements (data-float)
        document.querySelectorAll<HTMLElement>("[data-float]").forEach((e, i) => {
          e.style.translate = `0 ${Math.sin(t * 1.2 + i * 2) * 12}px`;
        });
      };
      gsap.ticker.add(ticker);

      // --- core rotation on scroll (scrub) ---
      gsap.to("#core", {
        rotate: 240, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      // --- marquee skew on scroll velocity (mirrors reference) ---
      // The MarqueeStrip component handles its own ticker, but we also need
      // the sticky index highlight which is done via ScrollTrigger below.

      // --- sticky index highlight (ScrollTrigger) ---
      ScrollTrigger.create({
        trigger: "#list",
        start: "top 45%",
        end: "bottom 45%",
        onUpdate: () => {
          const blocks = document.querySelectorAll<HTMLElement>(".block-s");
          const links = document.querySelectorAll<HTMLElement>(".ix");
          blocks.forEach((b, i) => {
            // fallback: check if block is near center viewport
            const rect = b.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top < vh * 0.55 && rect.bottom > vh * 0.45) {
              links.forEach((l, j) => {
                l.classList.toggle("bg-ink", j === i);
                l.classList.toggle("text-lime", j === i);
              });
            }
          });
        },
      });

      // Also create individual ScrollTriggers for each block-s for scrub animations
      document.querySelectorAll<HTMLElement>(".block-s").forEach((b, i) => {
        gsap.from(b, {
          y: 120, rotate: 3, scale: 0.94, ease: "none",
          scrollTrigger: { id: `block-${i}`, trigger: b, start: "top bottom", end: "top 60%", scrub: 1 },
        });
        gsap.from(b.querySelectorAll(".gi"), {
          x: -30, autoAlpha: 0, stagger: 0.08, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: b.querySelector("ul"), start: "top 80%" },
        });
        gsap.from(b.querySelectorAll(".mk"), {
          x: 60, autoAlpha: 0, stagger: 0.14, duration: 0.8, ease: "back.out(1.6)",
          scrollTrigger: { trigger: b.querySelector("ul"), start: "top 80%" },
        });
      });

      // Node/wire animations for flow demo
      gsap.from(".node", {
        opacity: 0, stagger: 0.12, duration: 0.5, clearProps: "opacity",
        scrollTrigger: { trigger: "#flow", start: "top 80%" },
      });

      // Pop cards for models
      gsap.from(".pop", {
        y: 140, rotate: (i: number) => [-8, 3, 9][i] ?? 0, autoAlpha: 0,
        stagger: 0.12, duration: 1.1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: "#models", start: "top 82%" },
      });

      // Float elements
      document.querySelectorAll<HTMLElement>("[data-float]").forEach((e) => {
        const f = parseFloat(e.dataset.float || "0");
        gsap.to(e, {
          y: -120 * f, rotate: 60 * f, ease: "none",
          scrollTrigger: { trigger: e.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      // Giant footer text
      gsap.from("#giant span", {
        yPercent: 100, stagger: 0.08, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: "#giant", start: "top 98%" },
      });

      // Progress bar & nav hide on scroll
      let lastY = 0;
      const onScroll = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const bar = document.getElementById("bar");
        if (bar) bar.style.transform = `scaleX(${y / max})`;
        const nav = document.getElementById("nav");
        if (nav) nav.style.transform = y > lastY && y > 300 ? "translateY(-120%)" : "";
        lastY = y;
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        gsap.ticker.remove(ticker);
        window.removeEventListener("load", onLoad);
        window.removeEventListener("scroll", onScroll);
        ctx.revert();
      };
    }, scope);
    return () => ctx.revert();
  }, []);
  return null;
}
