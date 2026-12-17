"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCalm } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/** Decorative art image with idle float + scroll scrub, mirroring reference data-float. */
export default function FloatArt({
  src,
  float = 1,
  className = "",
  sizes = "300px",
  priority = false,
}: {
  src: string;
  float?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -140 * float,
        rotate: 70 * float,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
    // Reference uses gsap.ticker (time in SECONDS). Using a raw rAF timestamp
    // (milliseconds) here made sin(t*1.2) advance ~20rad/frame -> random jumping.
    const tick = (t: number) => {
      el.style.translate = `0 ${Math.sin(t * 1.2 + float * 2) * 12}px`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, [float]);

  return (
    <Image
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      width={600}
      height={600}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

/** Magnetic hover wrapper for buttons/links (fine pointers, non-calm only). */
export function Magnetic({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      isCalm() ||
      !window.matchMedia("(hover:hover) and (pointer:fine)").matches
    )
      return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    };
    const leave = () => {
      el.style.translate = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}
