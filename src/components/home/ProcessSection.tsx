"use client";

import { useEffect, useRef } from "react";
import { PROCESS_SECTION } from "@/data/home";
import { isCalm } from "@/lib/scroll";

const TOOLS: Record<string, { s: string; n: string; g: "fe" | "be" | "ai" | "bz" }> = {
  nt: { s: "Nt", n: "Notion", g: "bz" },
  lo: { s: "Lo", n: "Loom", g: "bz" },
  sl: { s: "Sl", n: "Slack", g: "bz" },
  fg: { s: "Fg", n: "Figma", g: "fe" },
  sk: { s: "Sk", n: "Storybook", g: "fe" },
  nx: { s: "Nx", n: "Next.js", g: "fe" },
  no: { s: "No", n: "Node.js", g: "be" },
  pg: { s: "Pg", n: "PostgreSQL", g: "be" },
  n8: { s: "N8", n: "n8n", g: "ai" },
  oa: { s: "Oa", n: "OpenAI", g: "ai" },
  za: { s: "Za", n: "Zapier", g: "bz" },
  vc: { s: "Vc", n: "Vercel", g: "be" },
  se: { s: "Se", n: "Sentry", g: "be" },
};

const GROUP_STYLE: Record<string, { gt: string; gs: string }> = {
  fe: { gt: "#E8EFFF", gs: "#1E3A8A" },
  be: { gt: "#E6F5EC", gs: "#14532D" },
  ai: { gt: "#FFEFE2", gs: "#B34700" },
  bz: { gt: "#EFEAFF", gs: "#4C1D95" },
};

const STEPS: Array<{
  t: string;
  w: string;
  d: string;
  tools: string[];
  get: string;
}> = [
  {
    t: "Discover",
    w: "Week 1",
    d: "We talk through your goals, your tools and the work that eats your week. I map what to automate first and what can wait.",
    tools: ["nt", "lo", "sl"],
    get: "a written scope with a fixed price.",
  },
  {
    t: "Design",
    w: "Week 1\u20132",
    d: "I sketch the screens and the flow of data, so you can see how it works before any code is written.",
    tools: ["fg", "sk", "nt"],
    get: "clickable wireframes and a system map.",
  },
  {
    t: "Build",
    w: "Week 2\u20135",
    d: "I build in short cycles and share a working preview every week, so you can test real features early.",
    tools: ["nx", "no", "pg"],
    get: "a weekly demo link and a short update.",
  },
  {
    t: "Automate",
    w: "Week 4\u20136",
    d: "I connect your apps, add the AI steps and set alerts, so the system runs without anyone pushing it.",
    tools: ["n8", "oa", "za"],
    get: "live automations with logs you can read.",
  },
  {
    t: "Launch & support",
    w: "Week 6+",
    d: "We go live together. I show your team how it works and stay on hand for fixes and new ideas.",
    tools: ["vc", "se", "sl"],
    get: "launch, handover docs and 30 days of support.",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const procRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const stepEls = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const proc = procRef.current;
    const line = lineRef.current;
    if (!section || !proc || !line) return;

    const calm = isCalm();
    const revealEls = section.querySelectorAll<HTMLElement>(".rv, .rise.rh");
    let revealIO: IntersectionObserver | null = null;
    if (calm || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            revealIO?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      revealEls.forEach((el) => revealIO!.observe(el));
    }

    let cancelled = false;
    const measure = () => {
      const steps = stepEls.current.filter(Boolean) as HTMLElement[];
      const ys = steps.map((s) => {
        const n = s.querySelector<HTMLElement>(".pnod");
        if (!n) return 0;
        return s.offsetTop + n.offsetTop + n.offsetHeight / 2;
      });
      if (!ys.length) return;
      const lineTop = ys[0];
      const lineLen = Math.max(1, ys[ys.length - 1] - ys[0]);
      line.style.top = `${lineTop}px`;
      line.style.height = `${lineLen}px`;
    };
    measure();
    const onLoad = () => {
      if (!cancelled) measure();
    };
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);

    const scrub = () => {
      const r = proc.getBoundingClientRect();
      const lineTop = parseFloat(line.style.top || "0");
      const lineLen = Math.max(1, parseFloat(line.style.height || "1"));
      const raw = window.innerHeight * 0.62 - r.top - lineTop;
      const fill = Math.max(0, Math.min(lineLen, raw));
      proc.style.setProperty("--p", (fill / lineLen).toFixed(4));
      stepEls.current.forEach((s) => {
        if (!s) return;
        const n = s.querySelector<HTMLElement>(".pnod");
        if (!n) return;
        const ny = s.offsetTop + n.offsetTop + n.offsetHeight / 2 - lineTop;
        s.classList.toggle("passed", raw >= ny - 1);
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        scrub();
      });
    };
    const onResize = () => {
      measure();
      if (!calm) onScroll();
    };

    if (calm) {
      proc.style.setProperty("--p", "1");
      stepEls.current.forEach((s) => s?.classList.add("passed"));
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      scrub();
    }
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      revealIO?.disconnect();
      window.removeEventListener("load", onLoad);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="sec-paper on-paper py-16 md:py-28"
      aria-labelledby="proc-h"
    >
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <h2 id="proc-h" className="h-display h2 rise rh">
              <span>{PROCESS_SECTION.heading}</span>
            </h2>
            <p className="rv mt-4 max-w-[560px] text-[17px] text-muted-paper">
              Five clear steps. You always know what happens this week, which
              tools I use and what you get.
            </p>
          </div>
          <dl className="rv grid grid-cols-3 gap-2 sm:gap-3 lg:w-[480px]">
            <div className="rounded-2xl border border-ink/10 bg-white px-3 py-3 sm:px-4">
              <dt className="text-[14px] text-muted-paper">Typical build</dt>
              <dd className="mt-1 font-display text-[19px] font-bold sm:text-[21px]">
                6–8 weeks
              </dd>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white px-3 py-3 sm:px-4">
              <dt className="text-[14px] text-muted-paper">Pricing</dt>
              <dd className="mt-1 font-display text-[19px] font-bold sm:text-[21px]">
                Fixed
              </dd>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white px-3 py-3 sm:px-4">
              <dt className="text-[14px] text-muted-paper">Demos</dt>
              <dd className="mt-1 font-display text-[19px] font-bold sm:text-[21px]">
                Weekly
              </dd>
            </div>
          </dl>
        </div>
        <div className="proc-box rv mt-8 md:mt-10" id="proc" ref={procRef}>
          <span className="proc-line" aria-hidden="true" ref={lineRef}>
            <span className="proc-fill"></span>
          </span>
          <ol>
            {STEPS.map((step, i) => (
              <li
                key={step.t}
                ref={(el) => {
                  stepEls.current[i] = el ?? null;
                }}
                className="pstep"
              >
                <span className="pnod" aria-hidden="true"></span>
                <p className="pnum" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-[24px] font-bold tracking-tight md:text-[28px]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.t}
                    </h3>
                    <span className="chip chip-p !bg-paper">{step.w}</span>
                  </div>
                  <p className="mt-2 max-w-[480px] text-[16px] text-muted-paper">
                    {step.d}
                  </p>
                </div>
                <div>
                  <p className="plabel">Tools</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {step.tools.map((k) => {
                      const tool = TOOLS[k];
                      const g = GROUP_STYLE[tool.g];
                      return (
                        <li
                          key={k}
                          className="tpill"
                          style={{ "--gt": g.gt, "--gs": g.gs } as React.CSSProperties}
                        >
                          <span className="s" aria-hidden="true">
                            {tool.s}
                          </span>
                          {tool.n}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-4 flex items-start gap-2 text-[15px] text-ink">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-accent-ink)"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="mt-1 flex-none"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span>
                      <span className="font-semibold">You get:</span>{" "}
                      {step.get}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
