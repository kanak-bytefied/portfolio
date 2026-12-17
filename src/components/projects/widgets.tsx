"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASES, CASE_CATEGORIES, type Category } from "@/data/cases";
import { shot } from "@/data/site";
import { CaseModal } from "@/components/home/WorkSection";
import { isCalm, isFine } from "@/lib/scroll";
import { Words } from "@/components/motion/anim";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- 3D screenshot wall hero ---------------- */
export function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || isCalm()) return;
    const cols = root.querySelectorAll<HTMLElement>(".col");
    const ys = [0, 0, 0, 0];
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(root);
    let raf = 0;
    const loop = () => {
      if (visible) {
        const dt = 1 / 60;
        cols.forEach((colEl, c) => {
          const half = colEl.scrollHeight / 2 || 1;
          const dir = colEl.dataset.dir === "1" ? 1 : -1;
          ys[c] =
            (ys[c] + dt * 25 * (1 + Math.abs(window.scrollY % 7) * 0.02)) %
            half;
          colEl.style.transform = `translateY(${dir > 0 ? ys[c] - half : -ys[c]}px)`;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ctx = gsap.context(() => {
      const wallEl = root.querySelector("#wall");
      const htitleEl = root.querySelector("#htitle");
      const heroEl = root.querySelector("#hero");
      if (wallEl && heroEl) {
        gsap.to(wallEl, {
          rotateX: 0,
          rotateZ: 0,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
      if (htitleEl && heroEl) {
        gsap.to(htitleEl, {
          scale: 0.75,
          opacity: 0,
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom 25%",
            scrub: true,
          },
        });
      }
    }, root);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const columns = [0, 1, 2, 3].map((c) => {
    const set = CASES.filter((_, i) => i % 4 === c).concat(
      CASES.filter((_, i) => i % 4 === (c + 1) % 4),
    );
    return { c, set, doubled: [...set, ...set] };
  });

  return (
    <div className="absolute inset-0 perspective-[1100px]" aria-hidden="true">
      <div
        id="wall"
        ref={ref}
        className="absolute inset-[-15%] grid grid-cols-3 md:grid-cols-4 gap-3 md:gap-5"
      >
        {columns.map(({ c, doubled }) => (
          <div key={c} className={c === 3 ? "hidden md:block" : ""}>
            <div
              className="col space-y-3 md:space-y-5"
              data-dir={c % 2 ? 1 : -1}
            >
              {doubled.map((p, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${p.slug}-${i}`}
                  src={shot(p.slug)}
                  alt=""
                  className="w-full rounded-xl"
                  loading={i < 4 ? "eager" : "lazy"}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Spotlight ---------------- */
export function Spotlight({ onOpen }: { onOpen: (i: number) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (isCalm() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "#spotimg",
        {
          scale: 0.55,
          rotateX: 35,
          transformPerspective: 1200,
          borderRadius: 80,
        },
        {
          scale: 1,
          rotateX: 0,
          borderRadius: 24,
          ease: "none",
          scrollTrigger: {
            trigger: "#spot",
            start: "top 80%",
            end: "top top",
            scrub: 1,
          },
        },
      );
    });
    return () => ctx.revert();
  }, []);
  const p = CASES[0];
  return (
    <div
      id="spotpin"
      className="min-h-svh flex flex-col items-center justify-center py-20 px-4"
    >
      <h2 className="h2 split reveal text-center mb-8">
        <Words text="In the spotlight" />
      </h2>
      <button
        id="spotimg"
        ref={ref}
        type="button"
        className="view relative w-full max-w-300 aspect-10/7 md:aspect-video rounded-4xl overflow-hidden text-left"
        data-cur="Open"
        onClick={() => onOpen(0)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shot(p.slug)}
          alt={`${p.name} support inbox screen`}
          className="w-full h-full object-cover object-top"
        />
        <span className="absolute inset-x-0 bottom-0 p-5 md:p-10 bg-linear-to-t from-ink via-ink/80 to-transparent flex flex-wrap items-end justify-between gap-3 text-white">
          <span>
            <span className="block font-display font-extrabold text-4xl md:text-7xl">
              {p.name}
            </span>
            <span className="text-white/70">{p.summary}</span>
          </span>
          <span className="font-display font-extrabold text-3xl md:text-6xl text-accent">
            {p.resultNumber} drafted
          </span>
        </span>
      </button>
    </div>
  );
}

/* ---------------- Filterable grid / list + peek + modal ---------------- */
const LAYOUT = [
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-3",
  "md:col-span-3",
];

export function ProjectsExplorer({
  openIdx,
  setOpenIdx,
}: {
  openIdx: number | null;
  setOpenIdx: (i: number | null) => void;
}) {
  const [cat, setCat] = useState<(typeof CASE_CATEGORIES)[number]>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [peek, setPeek] = useState<string | null>(null);
  const [peekPos, setPeekPos] = useState({ x: 0, y: 0 });
  const gridRef = useRef<HTMLDivElement>(null);

  const list = CASES.map((p, i) => [p, i] as const).filter(
    ([p]) => cat === "All" || p.category === (cat as Category),
  );

  useEffect(() => {
    if (isCalm() || !gridRef.current) return;
    const els = gridRef.current.querySelectorAll(
      view === "grid" ? ".item" : ".lrow",
    );
    const tweens = Array.from(els).map((el, k) =>
      gsap.fromTo(
        el,
        { y: 90, opacity: 0, clipPath: "inset(30% 0 0 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0 0 0)",
          duration: 0.9,
          delay: (k % 2) * 0.1,
          ease: "expo.out",
          clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      ),
    );
    ScrollTrigger.refresh();
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [cat, view]);

  const navigate = (d: 1 | -1) => {
    if (openIdx === null) return;
    const ids = list.map(([, i]) => i);
    const at = ids.indexOf(openIdx);
    setOpenIdx(
      at < 0
        ? (openIdx + d + CASES.length) % CASES.length
        : ids[(at + d + ids.length) % ids.length],
    );
  };

  const item = openIdx === null ? null : CASES[openIdx];

  return (
    <div ref={gridRef}>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          id="filters"
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {CASE_CATEGORIES.map((c) => {
            const on = cat === c;
            return (
              <button
                key={c}
                className={`ft mag rounded-full border-2 px-5 py-2.5 font-semibold ${on ? "bg-ink text-accent border-ink" : "border-ink/15"}`}
                aria-pressed={on}
                onClick={() => setCat(c)}
              >
                {c}{" "}
                <sup className="opacity-60">
                  {c === "All"
                    ? CASES.length
                    : CASES.filter((p) => p.category === c).length}
                </sup>
              </button>
            );
          })}
        </div>
        <div
          className="flex rounded-full border border-ink/20 p-1 text-sm"
          role="group"
          aria-label="View"
        >
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              className={`vw rounded-full px-5 py-2 ${view === v ? "bg-ink text-accent" : ""}`}
              data-v={v}
              aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {v === "grid" ? "Grid" : "List"}
            </button>
          ))}
        </div>
      </div>
      <p id="count" className="mt-4 text-ink/50" role="status">
        Showing {list.length} of {CASES.length}
      </p>

      {view === "grid" ? (
        <div id="grid" className="mt-8 grid md:grid-cols-6 gap-x-6 gap-y-12">
          {list.map(([p, i], k) => {
            const span =
              list.length < 3
                ? "md:col-span-3"
                : list.length === 3
                  ? k === 0
                    ? "md:col-span-6"
                    : "md:col-span-3"
                  : LAYOUT[k % 6];
            return (
              <article key={p.slug} className={`item ${span}`}>
                <button
                  className="view tile relative block w-full h-64 md:h-104 rounded-[1.75rem] overflow-hidden bg-ink"
                  data-i={i}
                  data-cur="Open"
                  aria-label={`Open ${p.name}`}
                  onClick={() => setOpenIdx(i)}
                  onPointerMove={(e) => {
                    if (!isFine() || isCalm()) return;
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width,
                      y = (e.clientY - r.top) / r.height;
                    e.currentTarget.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 9}deg)`;
                    e.currentTarget.style.setProperty("--x", `${x * 100}%`);
                    e.currentTarget.style.setProperty("--y", `${y * 100}%`);
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.transform = "";
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot(p.slug)}
                    alt={`${p.name}: ${p.type}`}
                    className="shot w-full h-full object-cover object-top-left"
                    loading="lazy"
                  />
                  <span className="glare" />
                  <span className="absolute left-4 bottom-4 rounded-full bg-accent text-ink text-sm font-semibold px-4 py-1.5">
                    {p.resultNumber} {p.resultLabel}
                  </span>
                </button>
                <div className="flex justify-between gap-4 mt-4">
                  <div>
                    <h3 className="font-display font-extrabold text-3xl">
                      {p.name}
                    </h3>
                    <p className="text-ink/60">{p.summary}</p>
                  </div>
                  <div className="text-right shrink-0 text-sm text-ink/50">
                    <div>{p.category}</div>
                    <div>{p.year}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div id="rows" className="mt-8 border-t border-ink/15">
          {list.map(([p, i]) => (
            <button
              key={p.slug}
              className="lrow view w-full grid grid-cols-[1fr_auto] md:grid-cols-[1.2fr_1fr_8rem_4rem] gap-4 items-center text-left border-b border-ink/15 py-6"
              data-i={i}
              onClick={() => setOpenIdx(i)}
              onPointerEnter={() => {
                if (isFine()) setPeek(shot(p.slug));
              }}
              onPointerLeave={() => setPeek(null)}
              onPointerMove={(e) =>
                setPeekPos({
                  x: Math.min(e.clientX, window.innerWidth - 400),
                  y: e.clientY,
                })
              }
            >
              <span className="nm font-display font-extrabold text-3xl md:text-5xl">
                {p.name}
              </span>
              <span className="hidden md:block text-ink/60">{p.type}</span>
              <span className="hidden md:block font-semibold">
                {p.resultNumber}
              </span>
              <span className="text-ink/50">{p.year}</span>
            </button>
          ))}
        </div>
      )}
      <p className="mt-12 text-sm text-ink/50">
        Concept projects with sample results. Swap in your real client work.
      </p>

      <div
        id="peek"
        className={peek ? "on" : ""}
        style={{ translate: `${peekPos.x}px ${peekPos.y}px` }}
        aria-hidden="true"
      >
        {peek && <img src={peek} alt="" className="w-full" />}
      </div>
      <CaseModal
        item={item}
        variant="shot"
        onClose={() => {
          setOpenIdx(null);
          setPeek(null);
        }}
        onNavigate={navigate}
      />
    </div>
  );
}

export function ProjectsBody() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <>
      <section id="spot" className="relative">
        <Spotlight onOpen={setOpenIdx} />
      </section>
      <section
        id="all"
        className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32 overflow-hidden"
      >
        <div className="wrap">
          <h2 className="h2 split reveal">All projects</h2>
          <ProjectsExplorer openIdx={openIdx} setOpenIdx={setOpenIdx} />
        </div>
      </section>
    </>
  );
}

/* ---------------- closing section: next-steps cards ---------------- */
const NEXT_STEPS = [
  {
    title: "Share the outcome",
    text: "A few lines on the problem and the result you want. Plain language is enough â€” I'll ask the technical questions.",
  },
  {
    title: "Get scope + fixed quote",
    text: "Within two working days you get the plan, timeline and price in writing. No code â€” and no commitment â€” until you approve it.",
  },
  {
    title: "Build, tested in the open",
    text: "Short cycles with a live preview link and a written update every working day, plus 30 days of fixes after launch.",
  },
];

/** Entrance (GSAP on the outer li) + tilt/spotlight hover (inner card),
 *  following the project tiles above and ModelCard on the services page.
 *  The two transforms live on different elements so they never fight. */
export function NextSteps() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (isCalm() || !root) return;
    const ctx = gsap.context(() => {
      gsap.from(".step-pop", {
        y: 60,
        opacity: 0,
        rotate: (i: number) => [-3, 2, -2][i] ?? 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: root, start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="mt-12 grid gap-4 md:grid-cols-3 list-none">
      {NEXT_STEPS.map((s) => (
        <li key={s.title} className="step-pop h-full">
          <div
            className="tile group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-panel p-7 shadow-xl shadow-black/20 hover:border-accent/60 hover:shadow-2xl hover:shadow-black/40"
            style={{
              transition:
                "transform .25s ease-out, border-color .3s ease, box-shadow .3s ease",
            }}
            onPointerMove={(e) => {
              if (!isFine() || isCalm()) return;
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width,
                y = (e.clientY - r.top) / r.height;
              e.currentTarget.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 7).toFixed(2)}deg) translateY(-6px) scale(1.02)`;
              e.currentTarget.style.setProperty("--x", `${x * 100}%`);
              e.currentTarget.style.setProperty("--y", `${y * 100}%`);
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.transform = "";
            }}
          >
            <span className="glare" />
            <span
              aria-hidden="true"
              className="relative inline-block"
              style={{ transform: "translateZ(24px)" }}
            >
              <span className="inline-block font-display text-2xl text-accent transition-transform duration-500 group-hover:rotate-180">
                âœ³
              </span>
            </span>
            <h3
              className="relative font-display font-bold text-2xl mt-4"
              style={{ transform: "translateZ(20px)" }}
            >
              {s.title}
            </h3>
            <p
              className="relative mt-3 text-white/70"
              style={{ transform: "translateZ(12px)" }}
            >
              {s.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

