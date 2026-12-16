"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Full 0→100 count on every load. Keep in sync with HERO_ENTRANCE_DELAY below. */
const COUNT_DURATION = 1.5;
/** Non-home routes show only the loading phase (brand + bar, no count) for this long, then the same panel exit. */
export const LOADING_DURATION = 0.9;
/** Hero entrance starts just as the count finishes and the panels slide away. */
export const HERO_ENTRANCE_DELAY = 1.7;

/** Global route loader (mounted in the root layout): every route starts
 *  behind this overlay. Home plays the full 0→100 count; every other route
 *  shows just the loading phase, then the identical panel exit. Keyed by
 *  pathname so each navigation remounts it fresh. */
export function Loader() {
  const pathname = usePathname();
  // Bumped to replay the count when the page is restored from the browser's
  // back/forward cache (bfcache), where JS state — including the loader's
  // `gone` flag — is frozen instead of remounted, so effects alone would
  // never re-run. Remounting via `key` gives each replay fresh state
  // (count starts at 0, panels untransformed) instead of resetting state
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
  // bfcache restore mounts a fresh loader and replays the full 0→100 count.
  return <LoaderInner key={`${pathname}-${runId}`} isHome={pathname === "/"} />;
}

function LoaderInner({ isHome }: { isHome: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  // null until the effect starts counting: the server-rendered /
  // pre-hydration phase is a distinct loading screen (brand +
  // progress bar, no number slot), so the sequence reads
  // loading -> counting -> page, and users never see a frozen "0"
  // or a half-empty counting layout while JS/CSS still load.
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
    // Panels must start in place, whatever a previous effect run left behind.
    const el = root.current;
    if (el) gsap.set([el.querySelector("#l1"), el.querySelector("#l2")], { yPercent: 0 });
    let exit: gsap.core.Timeline | undefined;
    const playExit = () => {
      const el = root.current;
      if (!el) return;
      const l1 = el.querySelector("#l1");
      const l2 = el.querySelector("#l2");
      exit = gsap.timeline({ onComplete: () => { setGone(true); getLenis()?.start(); } })
        .to(l1, { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
        .to(l2, { yPercent: -100, duration: 0.8, ease: "expo.inOut" }, "-=.65");
    };
    let tween: gsap.core.Tween | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let rafCount: number | null = null;
    if (isHome) {
      // Switch to the counting layout right away (number starts at 0)
      // instead of waiting for the tween's first tick, which can lag
      // behind hydration work and make the count appear mid-flight.
      // Linear ease + direct DOM text updates: constant speed 0→100
      // with no easing slowdown anywhere (98→100 included), no
      // per-frame React re-render hitch, and no breakpoint between
      // numbers — just one continuous fast count.
      rafCount = requestAnimationFrame(() => setCount(0));
      const obj = { v: 0 };
      tween = gsap.to(obj, {
        v: 100, duration: COUNT_DURATION, ease: "none",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.min(100, Math.max(0, Math.round(obj.v))));
          }
        },
        onComplete: playExit,
      });
    } else {
      // Non-home: stay on the loading phase (count stays null, so only the
      // brand + progress bar render), then play the identical panel exit.
      timer = setTimeout(playExit, LOADING_DURATION * 1000);
    }
    return () => {
      if (rafCount !== null) cancelAnimationFrame(rafCount);
      if (timer) clearTimeout(timer);
      tween?.kill(); exit?.kill(); getLenis()?.start();
    };
  }, [isHome]);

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
        #loader .loader-logo-sm{height:38px;width:auto;align-self:flex-start}
        #loader .loader-logo-lg{height:64px;width:auto}
        #loader .loader-bottom{display:flex;align-items:flex-end;justify-content:flex-end;gap:16px}
        #loader .loader-msg{color:rgba(255,255,255,.6);max-width:12rem}
        #loader .loader-count{font-size:28vw;line-height:.8;height:.8em;color:#c7ff00;font-variant-numeric:tabular-nums;font-weight:800;text-align:right;animation:loader-count-in .35s ease-out both}
        #loader .loader-loading{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center}
        #loader .loader-bar{width:180px;height:4px;border-radius:999px;background:rgba(255,255,255,.15);overflow:hidden}
        #loader .loader-bar i{display:block;height:100%;width:40%;border-radius:999px;background:#c7ff00;animation:loader-slide 1.1s ease-in-out infinite}
        @keyframes loader-slide{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}
        @keyframes loader-count-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @media (min-width:768px){#loader #l1{padding:40px}#loader .loader-count{font-size:18vw}#loader .loader-logo-sm{height:44px}#loader .loader-logo-lg{height:80px}}
      `}</style>
      <div id="loader" ref={root} className="fixed inset-0 z-100">
        <div className="absolute inset-0 bg-violet" id="l2" />
        <div className="absolute inset-0 bg-ink flex flex-col justify-between p-6 md:p-10" id="l1">
          {count === null ? (
            <div className="loader-loading">
              <Image src="/images/logo.png" alt="SUMAN — Creative Developer" width={1888} height={539} priority className="loader-logo-lg" />
              <div className="loader-bar" aria-hidden="true"><i /></div>
              <div className="loader-msg">Loading the good stuff</div>
            </div>
          ) : (
            <>
              <Image src="/images/logo.png" alt="" aria-hidden="true" width={1888} height={539} className="loader-logo-sm self-start" />
              <div className="loader-bottom flex items-end justify-end gap-4">
                <div ref={countRef} className="loader-count font-display font-extrabold text-[28vw] md:text-[18vw] leading-[.8] text-lime tabular-nums">{count}</div>
              </div>
            </>
          )}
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
    // Scrub tween created in the entrance onComplete (below); held here so
    // cleanup can kill it + its ScrollTrigger (it is created after the
    // context callback returns, so ctx.revert() may not own it).
    let knotScrub: gsap.core.Tween | undefined;
    const ctx = gsap.context(() => {
      const from = (t: string, v: gsap.TweenVars) =>
        gsap.from(t, { ...v, scrollTrigger: { trigger: t === ".pop" ? ".pop" : t, start: "top 85%" } });

      // hero entrance (after loader) — the loader always runs the full
      // count, so the delay is the same on every load.
      const delay = HERO_ENTRANCE_DELAY;
      gsap.set("#htitle .c", { yPercent: 115 });
      gsap.to("#htitle .c", { yPercent: 0, duration: 0.7, stagger: 0.045, ease: "expo.out", delay });
      gsap.from("#knot", {
        scale: 0.3, rotate: -120, opacity: 0, duration: 1.05, ease: "expo.out", delay,
        onComplete: () => {
          // Create the scroll scrub only now: created up front it recorded
          // the entrance's start values (scale 0.3 / rotate -120) as ITS
          // start, so the first scroll snapped the knot tiny before it
          // regrew. Starting from the settled scale 1 / rotate 0, scroll
          // now shrinks (and rotates) it gradually through the hero.
          knotScrub = gsap.to("#knot", {
            rotate: 160, scale: 0.6, ease: "none",
            scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
          });
        },
      });
      gsap.from(".hfade", { y: 30, opacity: 0, duration: 0.55, stagger: 0.05, delay: delay + 0.08, clearProps: "all" });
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
      knotScrub?.scrollTrigger?.kill();
      knotScrub?.kill();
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

/** Generic loader-synced hero entrance for routes without their own Fx
 *  (projects, case-study index): hides #htitle words / .hfade / .hero-art
 *  immediately on mount, then plays them in as the global loader panels
 *  lift — same timing as ServicesHeroFx (LOADING_DURATION + panel-lift
 *  overlap). Cleanup lives ONLY in the effect return (see the
 *  ServicesHeroFx note below on ctx.revert() recursion). */
export function RouteHeroFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      gsap.set("#htitle .c", { yPercent: 115 });
      gsap.set(".hfade", { y: 30, autoAlpha: 0 });
      const art = scope.querySelectorAll(".hero-art");
      if (art.length) gsap.set(art, { scale: 0.6, autoAlpha: 0, rotate: -8 });
      const tl = gsap.timeline({ delay: LOADING_DURATION + 0.6 });
      tl.to("#htitle .c", { yPercent: 0, duration: 0.7, stagger: 0.045, ease: "expo.out" })
        .to(".hfade", { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.08, ease: "power3.out", clearProps: "all" }, "<0.1");
      if (art.length) {
        tl.to(art, { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.9, ease: "expo.out" }, "<");
      }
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

/** Hero heading scroll drift: each block line (or word, for the single-line
 *  case-study detail heading) slides in the opposite direction of its
 *  neighbour as the page scrolls, mirroring the home hero's
 *  `#htitle > span:nth-child(odd) xPercent -8 / (2) +8` scrub.
 *  Handles block-span headings and word-split `#htitle .w` spans. */
export function HeroTitleDriftFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      const lines = scope.querySelectorAll<HTMLElement>("#htitle > span");
      const wordEls = scope.querySelectorAll<HTMLElement>("#htitle .w");
      const targets: Array<{ el: HTMLElement; odd: boolean }> = [];
      if (lines.length) {
        lines.forEach((el, i) => targets.push({ el, odd: i % 2 === 0 }));
      } else {
        wordEls.forEach((el, i) => targets.push({ el, odd: i % 2 === 0 }));
      }
      if (!targets.length) return;
      const scrub = { trigger: "#hero", start: "top top", end: "bottom top", scrub: true };
      targets.forEach(({ el, odd }) =>
        gsap.to(el, { xPercent: odd ? -8 : 8, ease: "none", scrollTrigger: scrub })
      );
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

/** Services page hero entrance + continuous moon orbit + scroll-linked core rotation.
 *  Mirrors reference/suman-services.html. Cleanup lives ONLY in the effect
 *  return below: returning a cleanup from inside gsap.context() that calls
 *  ctx.revert() recurses (revert invokes the cleanup, which reverts again)
 *  — the resulting RangeError in StrictMode's simulated unmount aborted
 *  effect remounts for the whole subtree (hero, cursor, magnetic, marquee).
 *  Entrance uses set()+to() (the HomeFx pattern): set()+from() records the
 *  already-hidden values as the tween END, making the animation a no-op
 *  that leaves elements invisible. The global route loader is owned by
 *  Loader above, header progress/hide by Header.tsx, the footer #giant
 *  reveal by Footer.tsx, and the sticky-index scrollspy by ServiceIndex —
 *  none of those are duplicated here. */
export function ServicesHeroFx() {
  useEffect(() => {
    const scope = document.getElementById("top");
    if (!scope) return;
    const moonsEl = document.getElementById("moons");

    if (isCalm()) {
      // Reference no-anim fallback: park the chips statically around the core.
      moonsEl?.querySelectorAll<HTMLElement>(".moon").forEach((m, i) => {
        const a = (i / 6) * Math.PI * 2;
        m.style.opacity = "1";
        m.style.left = `${50 + Math.cos(a) * 40}%`;
        m.style.top = `${50 + Math.sin(a) * 40}%`;
        m.style.transform = "translate(-50%,-50%)";
      });
      return;
    }

    let tick: ((time: number, deltaTime: number) => void) | undefined;
    let onEnter: (() => void) | undefined;
    let onLeave: (() => void) | undefined;
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => undefined);

    const ctx = gsap.context(() => {
      // --- entrance (synced to the global loader exit below; elements are
      // set hidden immediately so nothing flashes before the panels lift) ---
      gsap.set("#htitle .c", { yPercent: 115 });
      gsap.set("#core", { scale: 0, rotate: -180 });
      gsap.set(".orbit", { scale: 0.4, autoAlpha: 0 });
      gsap.set(".moon", { autoAlpha: 0 });
      gsap.set(".hfade", { y: 30, autoAlpha: 0 });

      // Delay synced to the global loader's non-home exit: the loading
      // phase (LOADING_DURATION) then the panel slide-up reveal the hero.
      gsap.timeline({ delay: 1.5 })
        .to("#htitle .c", { yPercent: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" })
        .to("#core", { scale: 1, rotate: 0, duration: 1.4, ease: "expo.out" }, "<")
        .to(".orbit", { scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "<")
        .to(".moon", { autoAlpha: 1, duration: 0.6, stagger: 0.08 }, "<.2")
        .to(".hfade", { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, clearProps: "all" }, "<");

      // --- continuous orbit of the service chips (reference ticker) ---
      let spin = 0;
      let speed = 1;
      let hover = false;
      const systemEl = document.getElementById("system");
      onEnter = () => { hover = true; };
      onLeave = () => { hover = false; };
      moonsEl?.addEventListener("pointerenter", onEnter);
      moonsEl?.addEventListener("pointerleave", onLeave);
      tick = (_time: number, dt: number) => {
        speed += ((hover ? 0 : 1) - speed) * 0.08;
        const lenis = getLenis();
        const vel = lenis ? (lenis as { velocity?: number }).velocity ?? 0 : 0;
        spin += dt * 0.00018 * speed * (1 + Math.abs(vel) * 0.15);
        const R = systemEl?.offsetWidth || 520;
        moonsEl?.querySelectorAll<HTMLElement>(".moon").forEach((m, i) => {
          const a = spin + (i / 6) * Math.PI * 2;
          const r = R * (i % 2 ? 0.34 : 0.45);
          m.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px)`;
        });
      };
      gsap.ticker.add(tick);

      // --- core rotation on scroll (scrub) ---
      gsap.to("#core", {
        rotate: 240, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 },
      });

      // --- hero heading line drift on scroll (same as HomeFx) ---
      // Lines 1 & 3 drift left, line 2 drifts right, scrubbed through the
      // hero. Targets the line containers, so it composes with the entrance
      // tween on the inner .c word spans above.
      gsap.to("#htitle > span:nth-child(odd)", {
        xPercent: -8, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("#htitle > span:nth-child(2)", {
        xPercent: 8, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });

      // --- service blocks (list section) ---
      document.querySelectorAll<HTMLElement>(".block-s").forEach((b) => {
        gsap.from(b, {
          y: 120, rotate: 3, scale: 0.94, ease: "none",
          scrollTrigger: { trigger: b, start: "top bottom", end: "top 60%", scrub: 1 },
        });
        const ul = b.querySelector("ul");
        gsap.from(b.querySelectorAll(".gi"), {
          x: -30, autoAlpha: 0, stagger: 0.08, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ul, start: "top 80%" },
        });
        gsap.from(b.querySelectorAll(".mk"), {
          x: 60, autoAlpha: 0, stagger: 0.14, duration: 0.8, ease: "back.out(1.6)",
          scrollTrigger: { trigger: ul, start: "top 80%" },
        });
      });

      // --- workflow demo nodes + pricing/model cards ---
      gsap.from(".fnode", {
        opacity: 0, stagger: 0.12, duration: 0.5, clearProps: "opacity",
        scrollTrigger: { trigger: "#flow", start: "top 80%" },
      });
      gsap.from(".pop", {
        y: 140, rotate: (i: number) => [-8, 3, 9][i] ?? 0, autoAlpha: 0,
        stagger: 0.12, duration: 1.1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: "#models", start: "top 82%" },
      });
    }, scope);

    return () => {
      window.removeEventListener("load", onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (onEnter) moonsEl?.removeEventListener("pointerenter", onEnter);
      if (onLeave) moonsEl?.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, []);
  return null;
}
