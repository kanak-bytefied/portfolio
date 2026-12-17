"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Section reveals specific to the home page (runs over #top main). */
export function HomeFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      const from = (t: string, v: gsap.TweenVars) =>
        gsap.from(t, {
          ...v,
          scrollTrigger: {
            trigger: t === ".pop" ? ".pop" : t,
            start: "top 85%",
          },
        });

      // Knot shrinks and rotates as the hero scrolls away.
      gsap.to("#knot", {
        rotate: 160,
        scale: 0.6,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to("#htitle > span:nth-child(odd)", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("#htitle > span:nth-child(2)", {
        xPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      from(".exp", {
        x: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
      });
      from(".bar", {
        scaleY: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
      });
      gsap.utils.toArray<HTMLElement>(".pop").forEach((el, i) => {
        gsap.from(el, {
          y: 120,
          rotate: [-8, 3, 9][i] ?? 0,
          opacity: 0,
          duration: 1.1,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".tick").forEach((el) => {
        gsap.from(el, {
          scale: 0,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: { trigger: "#cmp", start: "top 82%" },
        });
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
        rotate: -180,
        scale: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: "#contact",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1,
        },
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
      const scrub = {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      };
      targets.forEach(({ el, odd }) =>
        gsap.to(el, {
          xPercent: odd ? -8 : 8,
          ease: "none",
          scrollTrigger: scrub,
        }),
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

/** Services page hero effects: continuous moon orbit + scroll-linked core
 *  rotation + section reveals. Mirrors reference/suman-services.html.
 *  Cleanup lives ONLY in the effect return below: returning a cleanup from
 *  inside gsap.context() that calls ctx.revert() recurses (revert invokes
 *  the cleanup, which reverts again) — the resulting RangeError in
 *  StrictMode's simulated unmount aborted effect remounts for the whole
 *  subtree (hero, cursor, magnetic, marquee). Header progress/hide is owned
 *  by Header.tsx, the footer #giant reveal by Footer.tsx, and the
 *  sticky-index scrollspy by ServiceIndex — none of those are duplicated
 *  here. */
export function ServicesHeroFx() {
  useEffect(() => {
    const scope = document.getElementById("top");
    if (!scope) return;
    const moonsEl = document.getElementById("moons");

    if (isCalm()) {
      // Reference no-anim fallback: park the chips statically around the core.
      moonsEl?.querySelectorAll<HTMLElement>(".moon").forEach((m, i) => {
        const a = (i / 6) * Math.PI * 2;
        m.style.left = `${50 + Math.cos(a) * 40}%`;
        m.style.top = `${50 + Math.sin(a) * 40}%`;
      });
      return;
    }

    let tick: ((time: number, deltaTime: number) => void) | undefined;
    let onEnter: (() => void) | undefined;
    let onLeave: (() => void) | undefined;
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready
      .then(() => ScrollTrigger.refresh())
      .catch(() => undefined);

    const ctx = gsap.context(() => {
      // --- continuous orbit of the service chips (reference ticker) ---
      // Percentage-based radius: the chips render in these same positions
      // server-side, so there is no clump/flash before the ticker starts.
      let spin = 0;
      let speed = 1;
      let hover = false;
      onEnter = () => {
        hover = true;
      };
      onLeave = () => {
        hover = false;
      };
      moonsEl?.addEventListener("pointerenter", onEnter);
      moonsEl?.addEventListener("pointerleave", onLeave);
      tick = (_time: number, dt: number) => {
        speed += ((hover ? 0 : 1) - speed) * 0.08;
        const lenis = getLenis();
        const vel = lenis
          ? ((lenis as { velocity?: number }).velocity ?? 0)
          : 0;
        spin += dt * 0.00018 * speed * (1 + Math.abs(vel) * 0.15);
        moonsEl?.querySelectorAll<HTMLElement>(".moon").forEach((m, i) => {
          const a = spin + (i / 6) * Math.PI * 2;
          const r = i % 2 ? 34 : 45;
          m.style.left = `${50 + Math.cos(a) * r}%`;
          m.style.top = `${50 + Math.sin(a) * r}%`;
        });
      };
      gsap.ticker.add(tick);

      // --- core rotation on scroll (scrub) ---
      gsap.to("#core", {
        rotate: 240,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // --- hero heading line drift on scroll (same as HomeFx) ---
      // Lines 1 & 3 drift left, line 2 drifts right, scrubbed through the
      // hero. Targets the line containers.
      gsap.to("#htitle > span:nth-child(odd)", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("#htitle > span:nth-child(2)", {
        xPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // --- service blocks (list section) ---
      document.querySelectorAll<HTMLElement>(".block-s").forEach((b) => {
        gsap.from(b, {
          y: 120,
          rotate: 3,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: b,
            start: "top bottom",
            end: "top 60%",
            scrub: 1,
          },
        });
        const ul = b.querySelector("ul");
        gsap.from(b.querySelectorAll(".gi"), {
          x: -30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ul, start: "top 80%" },
        });
        gsap.from(b.querySelectorAll(".mk"), {
          x: 60,
          autoAlpha: 0,
          stagger: 0.14,
          duration: 0.8,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ul, start: "top 80%" },
        });
      });

      // --- workflow demo nodes + pricing/model cards ---
      gsap.from(".fnode", {
        opacity: 0,
        stagger: 0.12,
        duration: 0.5,
        clearProps: "opacity",
        scrollTrigger: { trigger: "#flow", start: "top 80%" },
      });
      gsap.from(".pop", {
        y: 140,
        rotate: (i: number) => [-8, 3, 9][i] ?? 0,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "back.out(1.4)",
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
