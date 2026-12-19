"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCalm } from "@/lib/scroll";
import { REVEAL } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  stagger?: number;
  start?: string;
  duration?: number;
}

export function useReveal<T extends HTMLElement>(
  scopeRef: RefObject<T | null>,
  selector: string,
  options: RevealOptions = {},
) {
  const {
    y = REVEAL.y,
    stagger = REVEAL.stagger,
    start = REVEAL.start,
    duration = REVEAL.duration,
  } = options;

  useEffect(() => {
    if (isCalm() || !scopeRef.current) return;
    const scope = scopeRef.current;
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(selector, scope);
      if (!elements.length) return;
      gsap.from(elements, {
        y,
        autoAlpha: 0,
        duration,
        ease: REVEAL.ease,
        stagger,
        clearProps: "all",
        scrollTrigger: {
          trigger: elements[0] ?? scope,
          start,
          once: true,
        },
      });
    }, scope);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [scopeRef, selector, y, stagger, start, duration]);
}
