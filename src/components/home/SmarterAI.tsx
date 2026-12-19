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
        @media (prefers-reduced-motion: reduce) { .smarter-ai [dm-marquee] { animation: none; } }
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
            <div className="section_tag-wapper flex">
              <div className="section_tag-title font-outfit flex rounded-[1.5rem] border-accent-ink px-3 py-1 text-[1rem] font-normal leading-[150%] text-accent-ink max-[767px]:text-[0.875rem]">
                AI-Powered Design
              </div>
            </div>
            <h2 className="heading-h2 reveal font-redhat text-[3rem] font-bold leading-[120%] text-paper max-[767px]:text-[1.75rem]">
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
                <img src={IMG + "tree-lines.avif"} alt="" className="smarter-tree-line relative z-[4] mb-[-6px] w-[960px] max-w-full" />
              </div>
              <div ref={scope} className="smarter-items grid grid-cols-4 gap-6 max-[991px]:grid-cols-2 max-[991px]:gap-4 max-[767px]:grid-cols-1">
                {steps.map((step) => (
                  <div key={step.title} className="smarter-card-frame ai-step relative z-[1] h-full">
                    <div className="smarter-card h-full rounded-[24px] border-border bg-[url(/images/smarter-ai/card-bg.avif)] bg-cover bg-center bg-no-repeat p-5 max-[991px]:rounded-[16px]">
                      <div className="spacer-32 flex flex-col gap-8">
                        <div className="spacer-24 flex flex-col items-start gap-6">
                          <h3 className="heading-h5 font-redhat text-[1.5rem] font-bold leading-[120%] text-paper max-[767px]:text-[1.25rem]">
                            {step.title}
                          </h3>
                          <div className="smarter-card-brands flex flex-wrap gap-2">
                            {(BRANDS[step.title] ?? []).map((b) => (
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
                          <div className="smarter-card-procedures flex flex-wrap items-start justify-start gap-[6px]">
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
                data-trigger="navbar-gradient"
                href={cta.href}
                className="contact-button-wapper-main relative z-[5] flex h-14 flex-col items-center justify-center overflow-hidden rounded-[0.5rem] bg-gradient-to-b from-accent-ink to-accent px-8 text-left no-underline shadow-[inset_0_0.1rem_0.1875rem_#ffffffb8]"
              >
                <div className="ae-element_item-glow-wrapper pointer-events-off absolute inset-0 flex items-center justify-center">
                  <div className="ae-element_item-glow absolute inset-[50%_0%_0%_50%] h-20 w-full -translate-y-1/2 bg-[linear-gradient(90deg,#ffffffc9_61%,#fff_75%)] blur-[0.375rem]" />
                </div>
                <div className="ae-element_item-background pointer-events-off absolute inset-0 m-[0.0625rem] rounded-[0.75rem] bg-transparent bg-[linear-gradient([var(--color-accent-ink)]/25,var(--color-accent))]" />
                <div className="ae-element_item-content relative z-[2] text-paper">
                  <div className="button-primary-inside relative z-[1] flex h-full w-full items-center justify-center gap-2">
                    <span className="button-primary-text font-outfit text-[1rem] font-bold leading-[120%] tracking-[0.02rem] text-paper">
                      {cta.label}
                    </span>
                    <img src={IMG + "cta-arrow.svg"} alt="" className="button-primary-icon h-6 w-6 max-w-6 object-contain" />
                  </div>
                </div>
                <img src={IMG + "star6.avif"} alt="" width={37} height={37} className="image absolute right-0 top-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
