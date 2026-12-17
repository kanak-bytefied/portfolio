"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Server-friendly word splitter: renders .split > .w > .c spans for GSAP reveals. */
export function Words({ text }: { text: string }) {
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((p, i) =>
        /^\s+$/.test(p) || p === "" ? (
          <span key={i}> </span>
        ) : (
          <span className="w" key={i}>
            <span className="c">{p}</span>
          </span>
        ),
      )}
    </>
  );
}

/** Wraps page content and wires the reference site's generic scroll animations:
 *  .reveal heading word-rises, [data-count] counters, .pov scrub, hero .hfade intro. */
export default function PageMotion({
  children,
  intro = false,
}: {
  children: React.ReactNode;
  intro?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      // heading reveals
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((h) => {
        const words = h.querySelectorAll(".c");
        if (words.length)
          gsap.from(words, {
            yPercent: 115,
            rotate: 6,
            duration: 1,
            stagger: 0.05,
            ease: "expo.out",
            scrollTrigger: { trigger: h, start: "top 85%" },
          });
      });
      // simple reveal for the comparison cards (no scroll scrub)
      gsap.utils.toArray<HTMLElement>(".why-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      // counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      // POV paragraph word scrub
      gsap.utils.toArray<HTMLElement>(".pov").forEach((p) => {
        const words = p.querySelectorAll(".w");
        if (!words.length) return;
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      });
      if (intro) {
        gsap.from(".hfade", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.2,
          clearProps: "all",
        });
      }
    }, ref);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [intro]);

  return <div ref={ref}>{children}</div>;
}
