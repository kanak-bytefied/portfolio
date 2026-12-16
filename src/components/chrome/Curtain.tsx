"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import gsap from "gsap";
import { isCalm } from "@/lib/scroll";

/** Violet page-transition curtain: slides up on internal navigation, exits after route change.
 *
 *  The click interceptor MUST run in the capture phase. React (and Next <Link>'s
 *  own navigate-on-click handler) listens at the root container during bubbling,
 *  so a bubble-phase document listener fires too late: the router has already
 *  swapped the new page in, and only then does the curtain slide over it
 *  (page flash -> curtain -> page). In the capture phase we preventDefault
 *  before <Link> sees the click (it stands down on defaultPrevented), cover
 *  the screen, and only then router.push while covered. */
export default function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const pending = useRef<string | null>(null);

  // exit animation once an intercepted navigation lands
  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm()) return;
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;
    // Back/forward or non-intercepted (hash) navigation: no curtain was
    // raised for this change, so don't flash one now.
    if (!pending.current) return;
    pending.current = null;
    gsap.killTweensOf(el);
    gsap.fromTo(el, { y: "0%" }, {
      y: "-100%", duration: 0.8, ease: "expo.inOut", delay: 0.15, overwrite: true,
      onComplete: () => gsap.set(el, { y: "100%" }),
    });
  }, [pathname]);

  // intercept internal page links (non-hash, different path) — capture phase, see above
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
      // Already covering for this exact href: let the running tween push.
      if (pending.current === href && gsap.isTweening(el)) return;
      pending.current = href;
      gsap.killTweensOf(el);
      gsap.fromTo(el, { y: "100%" }, {
        y: "0%", duration: 0.6, ease: "expo.inOut", overwrite: true,
        onComplete: () => { if (pending.current) router.push(pending.current); },
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-101 bg-violet pointer-events-none flex items-center justify-center font-display font-extrabold text-6xl"
      style={{ transform: "translateY(100%)" }}
    >
      SUMAN<span className="text-lime">✳</span>
    </div>
  );
}
