"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASES, CASE_CATEGORIES, type Category } from "@/data/cases";
import { shot, shotBefore } from "@/data/site";
import { isCalm } from "@/lib/scroll";
import { Words } from "@/components/motion/anim";
import { ArrowIcon as ArrowRightIcon } from "@/components/icons";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  ["brief", "Brief"],
  ["before", "Before and after"],
  ["system", "System"],
  ["build", "Build"],
  ["results", "Results"],
] as const;

/* ---------------- filterable case list ---------------- */
export function CaseList() {
  const [cat, setCat] = useState<(typeof CASE_CATEGORIES)[number]>("All");
  const shown = CASES.filter(
    (c) => cat === "All" || c.category === (cat as Category),
  );
  return (
    <>
      <div
        id="filters"
        className="mt-8 mb-10 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter case studies"
      >
        {CASE_CATEGORIES.map((c) => (
          <button
            key={c}
            className={`ft mag cursor-pointer rounded-full border border-white/25 px-5 py-2.5 font-semibold ${cat === c ? "bg-accent text-ink" : ""}`}
            data-c={c}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div id="cases" className="space-y-6">
        {shown.map((c, idx) => (
          <Link
            key={c.slug}
            href={`/case-study/${c.slug}`}
            data-c={c.category}
            data-cur="Read"
            className="cs view group grid md:grid-cols-[5rem_1fr_1fr] gap-6 md:gap-10 items-center rounded-4xl bg-paper text-ink p-6 md:p-10"
          >
            <span className="font-display font-extrabold text-4xl opacity-40">
              {String(CASES.indexOf(c) + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-sm opacity-60">
                {c.type}, {c.timeline}
              </span>
              <span className="block font-display font-extrabold text-4xl md:text-6xl tracking-tight mt-1">
                {c.name}
              </span>
              <span className="block mt-3 text-lg opacity-80">{c.problem}</span>
              <span className="block mt-6">
                <b className="font-display text-3xl">{c.resultNumber}</b>{" "}
                <span className="opacity-70">{c.resultLabel}</span>
              </span>
            </span>
            <span className="block rounded-2xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot(c.slug)}
                alt={`${c.name} screen`}
                className="w-full group-hover:scale-[1.03] transition-transform duration-700"
                loading={idx < 3 ? "eager" : "lazy"}
              />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <p className="text-sm opacity-50">
          Concept project with sample figures. Swap in your real client work.
        </p>
      </div>
    </>
  );
}

/* ---------------- chapter pill nav (scrollspy) ---------------- */
export function ChapterNav() {
  const [active, setActive] = useState<string>("");
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const brief = document.getElementById("brief");
      const results = document.getElementById("results");
      if (!brief || !results) return;
      const on =
        brief.getBoundingClientRect().top < window.innerHeight * 0.7 &&
        results.getBoundingClientRect().bottom > window.innerHeight * 0.6;
      setVisible(on);
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    CHAPTERS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <nav
      aria-label="Chapters"
      id="chapnav"
      className={`fixed bottom-4 inset-x-0 z-40 px-3 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <ul className="mx-auto w-fit max-w-full overflow-x-auto flex gap-1 rounded-full bg-ink/80 backdrop-blur border border-white/10 p-1 text-sm whitespace-nowrap">
        {CHAPTERS.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`ch block rounded-full px-4 py-2 ${active === id ? "bg-accent text-ink" : ""}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------------- before/after slider ---------------- */
export function BeforeAfter({ slug, name }: { slug: string; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(50);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const hint = { v: 50 };
    const tween = gsap.to(hint, {
      keyframes: { v: [50, 82, 20, 50] },
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setP(hint.v),
      scrollTrigger: { trigger: ref.current, start: "top 60%" },
    });
    return () => {
      tween.kill();
    };
  }, []);
  return (
    <div
      id="ba"
      ref={ref}
      className="relative mt-10 rounded-4xl overflow-hidden aspect-10/7 shadow-2xl"
      style={{ ["--p" as string]: `${p}%` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shotBefore(slug)}
        alt={`${name} before`}
        className="absolute inset-0 w-full h-full object-cover object-top"
        loading="lazy"
      />
      <div className="after absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shot(slug)}
          alt={`${name} after`}
          className="absolute inset-0 w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
      <div
        className="absolute inset-y-0 w-1 -ml-0.5 bg-accent pointer-events-none"
        style={{ left: `${p}%` }}
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-ink">
          <ArrowRightIcon className="h-6 w-6" />
        </span>
      </div>
      <span className="absolute left-4 bottom-4 rounded-full bg-ink text-white px-4 py-1.5 text-sm pointer-events-none">
        Before
      </span>
      <span className="absolute right-4 bottom-4 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold pointer-events-none text-ink">
        After
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(p)}
        aria-label="Compare before and after"
        onChange={(e) => setP(+e.target.value)}
      />
    </div>
  );
}

/* ---------------- case detail scroll animations ---------------- */
export function CaseFx() {
  useEffect(() => {
    if (isCalm()) return;
    const scope = document.getElementById("top");
    if (!scope) return;
    const ctx = gsap.context(() => {
      gsap.from("#cover", {
        scale: 0.82,
        y: 80,
        rotateX: 28,
        transformPerspective: 1200,
        ease: "none",
        scrollTrigger: {
          trigger: "#cover",
          start: "top bottom",
          end: "top 25%",
          scrub: 1,
        },
      });
      const from = (t: string, v: gsap.TweenVars) =>
        gsap.from(t, { ...v, scrollTrigger: { trigger: t, start: "top 85%" } });
      from(".ft", {
        y: 100,
        rotate: (i) => (i % 2 ? 5 : -5),
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "back.out(1.4)",
      });
      from(".ph", {
        x: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
      });
      from(".mbar", {
        scaleX: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
      });
      gsap.utils.toArray<HTMLElement>(".node, .wire").forEach((n, i) => {
        ScrollTrigger.create({
          trigger: "#flow",
          start: "top 75%",
          once: true,
          onEnter: () => setTimeout(() => n.classList.add("on"), i * 260),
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

/** Heading helper re-exported for case pages. */
export { Words };

