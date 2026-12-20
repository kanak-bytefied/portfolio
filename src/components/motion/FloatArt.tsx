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

/**
 * Plain inline-block wrapper around buttons/links. This used to apply a
 * magnetic hover effect (the button drifted toward the pointer); that
 * movement was removed by request. The span is kept so call-site classes
 * (w-full, hfade, mt-*) and layouts are unaffected.
 */
export function Magnetic({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`inline-block ${className}`}>{children}</span>;
}
