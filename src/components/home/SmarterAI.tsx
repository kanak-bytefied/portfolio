"use client";

import { useRef } from "react";
import { Words } from "@/components/motion/anim";
import { useReveal } from "@/components/motion/useReveal";
import { SMARTER_AI_SECTION } from "@/data/home";

const IMG = "/images/smarter-ai/";

const ROW_LEFT = [
  "marquee1-01.svg",
  "marquee1-02.avif",
  "marquee1-03.avif",
  "marquee1-04.avif",
  "marquee1-05.avif",
  "marquee1-06.avif",
  "marquee1-07.avif",
  "marquee1-08.avif",
  "marquee1-09.avif",
  "marquee1-10.avif",
];

const ROW_RIGHT = [
  "marquee2-01.avif",
  "marquee2-02.avif",
  "marquee2-03.avif",
  "marquee2-04.avif",
  "marquee2-05.avif",
  "marquee2-06.avif",
  "marquee2-07.avif",
  "marquee2-08.avif",
  "marquee2-09.avif",
  "marquee2-10.avif",
];

/* Connector paths over tree-lines.avif (3900x538 space): centre stem curves
   out along the horizontal bar (r=70 junction fillets), then curves down
   each drop (r=60 fillets) above the cards. */
const TREE_PATHS = [
  "M1965 10 V214 A70 70 0 0 1 1895 284 H86 A60 60 0 0 0 26 344 V522",
  "M1965 10 V214 A70 70 0 0 1 1895 284 H1360 A60 60 0 0 0 1300 344 V522",
  "M1965 10 V214 A70 70 0 0 0 2035 284 H2540 A60 60 0 0 1 2600 344 V522",
  "M1965 10 V214 A70 70 0 0 0 2035 284 H3814 A60 60 0 0 1 3873 344 V522",
];

const BRANDS: Record<string, string[]> = {
  "Discover & Strategy": ["brand-claude.avif", "brand-miro.avif", "brand-openai.avif"],
  Design: [
    "brand-figma.avif",
    "brand-aibrain-white.avif",
    "brand-firefly.avif",
    "brand-openai.avif",
  ],
  Build: [
    "brand-creature.avif",
    "brand-supabase.avif",
    "brand-purpleai.avif",
    "brand-doubleslash.avif",
  ],
  Optimise: ["brand-orangecurves.avif", "brand-claude.avif", "brand-openai.avif"],
};

export default function SmarterAI() {
  const scope = useRef<HTMLDivElement>(null);
  const { heading, subtext, steps, cta } = SMARTER_AI_SECTION;
  const emAt = heading.indexOf("Supercharged");
  const before = heading.slice(0, emAt).trimEnd();
  const after = heading.slice(emAt);

  useReveal(scope, ".ai-step", { stagger: 0.08 });

  return (
    <section className="smarter-ai relative z-[1] overflow-clip rounded-[2rem] bg-[url(/images/smarter-ai/section-bg.avif)] bg-top bg-contain text-paper">
      <div className="ai-section-bg absolute inset-0 bg-ink" aria-hidden="true" />
      <style>{`
        .smarter-ai [dm-marquee] {
          animation-name: dm-marquee-slide;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          animation-duration: var(--dm-marquee-dur, 120s);
        }
        .smarter-ai [dm-marquee="right"] { animation-direction: reverse; }
        .smarter-ai [dm-marquee-speed="360"] { --dm-marquee-dur: 360s; }
        @media (max-width: 991px) { .smarter-ai [dm-marquee-speed="360"] { --dm-marquee-dur: 520s; } }
        @media (max-width: 767px) { .smarter-ai [dm-marquee-speed="360"] { --dm-marquee-dur: 114s; } }
        @media (max-width: 478px) { .smarter-ai [dm-marquee-speed="360"] { --dm-marquee-dur: 139s; } }
        @keyframes dm-marquee-slide {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .smarter-ai .tree-flow-glow,
        .smarter-ai .tree-flow-core {
          fill: none;
          stroke-linecap: round;
          stroke-dasharray: 110 390;
          animation: tree-flow-dash 3s linear infinite;
        }
        .smarter-ai .tree-flow-glow {
          stroke: var(--color-accent);
          stroke-width: 22;
          opacity: 0.5;
        }
        .smarter-ai .tree-flow-core {
          stroke: var(--color-accent-soft);
          stroke-width: 8;
          opacity: 0.95;
        }
        @keyframes tree-flow-dash {
          to { stroke-dashoffset: -500; }
        }
        /* Card border glows softly as each flow packet hits (~89% of the 3s cycle). */
        .smarter-ai .smarter-card {
          animation: tree-card-border-glow 3s linear infinite;
        }
        @keyframes tree-card-border-glow {
          0%, 78%, 100% {
            border-color: var(--color-border);
            box-shadow: 0 0 0 0 rgb(255 122 26 / 0);
          }
          89% {
            border-color: rgb(255 122 26 / 0.65);
            box-shadow: 0 0 14px 0 rgb(255 122 26 / 0.18);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .smarter-ai [dm-marquee] { animation: none; }
          .smarter-ai .tree-flow-glow,
          .smarter-ai .tree-flow-core { animation: none; opacity: 0; }
          .smarter-ai .smarter-card { animation: none; }
        }
      `}</style>

      <div
        className="smarter-marquee-row absolute inset-x-0 top-0 z-0 flex translate-y-[380px] flex-col gap-6 max-[767px]:translate-y-[290px] max-[479px]:translate-y-[335px] max-[479px]:opacity-[0.43]"
      >
        <div dm-marquee="left" dm-marquee-speed="360" className="smarter-marquee-collection flex w-max items-center">
          <div className="smarter-marquee-group flex flex-none items-center gap-6 pr-6">
            {ROW_LEFT.map((f) => (
              <div key={f} className="smarter-marquee-item flex-none w-[85px] h-[85px] max-[479px]:w-[60px] max-[479px]:h-[60px]">
                <img src={IMG + f} alt="" className="smarter-marquee-icon h-full w-full object-contain" />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="smarter-marquee-group flex flex-none items-center gap-6 pr-6">
            {ROW_LEFT.map((f) => (
              <div key={f} className="smarter-marquee-item flex-none w-[85px] h-[85px] max-[479px]:w-[60px] max-[479px]:h-[60px]">
                <img src={IMG + f} alt="" className="smarter-marquee-icon h-full w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
        <div dm-marquee="right" dm-marquee-speed="360" className="smarter-marquee-collection flex w-max items-center">
          <div className="smarter-marquee-group flex flex-none items-center gap-6 pr-6">
            {ROW_RIGHT.map((f) => (
              <div key={f} className="smarter-marquee-item flex-none w-[85px] h-[85px] max-[479px]:w-[60px] max-[479px]:h-[60px]">
                <img src={IMG + f} alt="" className="smarter-marquee-icon h-full w-full object-contain" />
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="smarter-marquee-group flex flex-none items-center gap-6 pr-6">
            {ROW_RIGHT.map((f) => (
              <div key={f} className="smarter-marquee-item flex-none w-[85px] h-[85px] max-[479px]:w-[60px] max-[479px]:h-[60px]">
                <img src={IMG + f} alt="" className="smarter-marquee-icon h-full w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="smarter-overlay absolute left-0 top-0 z-[1] h-[700px] w-full mix-blend-hard-light bg-[radial-gradient(circle,#0000_31%,#000_85%),radial-gradient(circle,#030a1280,#060c1238_82%,#111212)]" aria-hidden="true" />
      <div className="smarter-overlay-two absolute left-0 top-0 z-[1] h-[700px] w-full mix-blend-hard-light bg-[radial-gradient(circle,#010a1500,#111212),radial-gradient(circle,#030a1200,#111212),radial-gradient(circle,#030a1200,#111212)]" aria-hidden="true" />
      <div className="smarter-marquee-overlay absolute left-0 top-0 z-[1] h-[346px] w-[40%] translate-y-[320px] mix-blend-multiply bg-[linear-gradient(var(--color-accent-ink),var(--color-accent-soft))] blur-[222px]" aria-hidden="true" />
      <div className="smarter-marquee-overlay-right absolute right-0 top-0 z-[1] h-[346px] w-[40%] translate-y-[320px] mix-blend-multiply bg-[linear-gradient(var(--color-accent-ink),var(--color-accent-soft))] blur-[222px]" aria-hidden="true" />

      <div className="relative px-[5.875rem] py-[6.25rem] max-[991px]:px-8 max-[767px]:px-5 max-[767px]:py-[3.75rem]">
        <div className="smarter-design-row container-main relative z-[5] mx-auto flex max-w-[78.25rem] flex-col gap-[90px] max-[991px]:gap-[56px]">
          <div className="spacer-16 center-aline-pc flex flex-col items-center gap-4 text-center">
            <h2 className="h2 reveal">
              <Words text={before} /> <em className="italic"><Words text={after} /></em>
            </h2>
            <p className="body-l font-outfit max-w-[42rem] text-[1.125rem] font-normal leading-[150%] tracking-[0.0225rem] text-body max-[767px]:text-[1rem]">
              {subtext.slice(0, subtext.indexOf("faster,") + "faster,".length)}
              <br />
              {subtext.slice(subtext.indexOf("faster,") + "faster,".length).trimStart()}
            </p>
          </div>

          <div className="spacer-56 center-aline-pc flex flex-col items-center gap-[3.5rem]">
            <div className="smarter-row flex flex-col">
              <div className="smarter-logo-wrap relative flex h-[202px] items-center justify-center max-[991px]:mb-5">
                <div className="smarter-logo absolute left-1/2 w-[372px] -translate-x-1/2 object-contain max-[991px]:h-auto max-[991px]:-translate-y-[18px]">
                  <img src={IMG + "center-logo.avif"} alt="" className="smarter-logo-image h-full w-full" />
                </div>
              </div>
              <div className="smarter-tree flex items-center justify-center max-[991px]:hidden">
                <div className="relative z-[4] mb-[-6px] w-[960px] max-w-full">
                  <img src={IMG + "tree-lines.avif"} alt="" className="smarter-tree-line block w-full" />
                  <svg
                    className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
                    viewBox="0 0 3900 538"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {TREE_PATHS.map((d) => (
                      <path key={d} d={d} pathLength={1000} className="tree-flow-glow" />
                    ))}
                    {TREE_PATHS.map((d) => (
                      <path key={d} d={d} pathLength={1000} className="tree-flow-core" />
                    ))}
                  </svg>
                </div>
              </div>
              <div ref={scope} className="smarter-items grid grid-cols-4 gap-6 max-[991px]:grid-cols-2 max-[991px]:gap-4 max-[767px]:grid-cols-1">
                {steps.map((step) => (
                  <div key={step.title} className="smarter-card-frame ai-step relative z-[1] h-full">
                    <div className="smarter-card h-full rounded-[24px] border-border bg-[url(/images/smarter-ai/card-bg.avif)] bg-cover bg-center bg-no-repeat p-5 max-[991px]:rounded-[16px]">
                      <div className="spacer-32 flex flex-col gap-8">
                        <div className="spacer-24 flex flex-col items-start gap-6">
                          <h3 className="heading-h5 font-display text-[1.5rem] font-bold leading-[120%] text-paper max-[767px]:text-[1.25rem]">
                            {step.title}
                          </h3>
                          <div className="smarter-card-brands flex flex-wrap gap-2">
                            {(BRANDS[step.title] ?? []).slice(0, 3).map((b) => (
                              <img
                                key={b}
                                src={IMG + b}
                                alt=""
                                className="smarter-card-brand-icon h-[56px] w-[56px] flex-none overflow-hidden rounded-[12px] object-contain shadow-[0_9.33px_16px_#ff45003d] max-[767px]:h-[48px] max-[767px]:w-[48px]"
                              />
                            ))}
                          </div>
                        </div>
                        <div className="spacer-8 flex flex-col gap-2">
                          <p className="body-s smarter-card-procedure-title font-outfit text-[0.875rem] font-normal leading-[150%] text-body">
                            PRODUCES:
                          </p>
                          <div className="smarter-card-procedures flex flex-col items-start gap-[6px]">
                            {step.produces.map((item) => (
                              <p
                                key={item}
                                className="body-s smarter-card-procedure font-outfit rounded-[8px] bg-accent-ink px-[10px] py-[2px] text-[0.875rem] font-normal leading-[150%] text-paper shadow-[inset_0_0_19px_#ffffff1f]"
                              >
                                {item}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="aline-center flex justify-center">
              <a
                href={cta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-ink transition-colors hover:bg-accent-soft"
              >
                {cta.label}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
