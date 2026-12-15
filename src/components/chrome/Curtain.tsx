"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import gsap from "gsap";
import { isCalm } from "@/lib/scroll";

/** Violet page-transition curtain: slides up on internal navigation, exits after route change. */
export default function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const first = useRef(true);

  // exit animation on mount + every route change
  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm()) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { y: "100%" });
      return;
    }
    gsap.fromTo(el, { y: "0%" }, { y: "-100%", duration: 0.8, ease: "expo.inOut", delay: 0.15, onComplete: () => gsap.set(el, { y: "100%" }) });
  }, [pathname]);

  // intercept internal page links (non-hash, different path)
  useEffect(() => {
    if (isCalm()) return;
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("/") || href.startsWith("/#") || href.includes("#")) return;
      if (href === window.location.pathname) return;
      e.preventDefault();
      const go = () => router.push(href);
      if (gsap.isTweening(el)) return;
      gsap.fromTo(el, { y: "100%" }, { y: "0%", duration: 0.6, ease: "expo.inOut", onComplete: go });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[101] bg-violet pointer-events-none flex items-center justify-center font-display font-extrabold text-6xl"
      style={{ transform: "translateY(100%)" }}
    >
      SUMAN<span className="text-lime">✳</span>
    </div>
  );
}
