import type { Metadata } from "next";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import {
  Portrait,
  Journey,
  Toolbox,
  Principles,
} from "@/components/about/widgets";
import { HeroTitleDriftFx } from "@/components/home/LoaderFx";
import { art, SITE } from "@/data/site";

export const metadata: Metadata = { title: "SUMAN — About" };

export default function AboutPage() {
  return (
    <PageMotion>
      <HeroTitleDriftFx />
      <main id="top">
        <section
          id="hero"
          className="relative min-h-svh flex flex-col justify-start overflow-hidden hero-top-badge pb-16"
        >
          <div
            className="absolute -left-32 bottom-0 w-[50vw] h-[50vw] rounded-full bg-violet/30 blur-[130px]"
            aria-hidden="true"
          />
          <FloatArt
            src={art("molecule")}
            float={1.3}
            className="absolute right-[36%] top-[14%] w-24 md:w-44"
          />
          <div className="wrap relative w-full grid lg:grid-cols-[1.2fr_.8fr] gap-12 items-center">
            <div>
              <h1
                className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem]"
                id="htitle"
              >
                <span className="block">
                  <Words text="Hi, I'm" />
                </span>
                <span className="block text-lime">
                  <Words text="Suman" />
                </span>
              </h1>
              <p className="hfade mt-8 text-xl md:text-2xl text-white/80 max-w-xl">
                I build websites, products and automations for people who would
                rather run their business than fight their software.
              </p>
              <div className="hfade mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href="#journey"
                    className="mag inline-block rounded-full bg-lime text-ink font-semibold px-8 py-4"
                  >
                    Read my journey
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mag inline-block rounded-full border border-white/25 px-8 py-4"
                  >
                    Say hello
                  </a>
                </Magnetic>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <section className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-36 overflow-hidden">
          <div className="wrap">
            <p className="pov split font-display font-bold text-3xl md:text-5xl leading-[1.1] tracking-tight max-w-4xl mx-auto text-center">
              <Words text="Design got me in. Automation kept me: I build the page people see and the system that runs it." />
            </p>
            <dl className="mt-20 grid grid-cols-4 border-y border-ink/15 divide-x divide-ink/15 text-center">
              <div className="py-6 px-2">
                <dd className="stat-number font-display font-extrabold uppercase text-4xl md:text-6xl">
                  <span data-count="780">780</span>+
                </dd>
                <dt className="text-ink/60 text-sm mt-1">Projects shipped</dt>
              </div>
              <div className="py-6 px-2">
                <dd className="stat-number font-display font-extrabold uppercase text-4xl md:text-6xl">
                  <span data-count="6">6</span>+
                </dd>
                <dt className="text-ink/60 text-sm mt-1">Years building</dt>
              </div>
              <div className="py-6 px-2">
                <dd className="stat-number font-display font-extrabold uppercase text-4xl md:text-6xl">
                  <span data-count="60">60</span>+
                </dd>
                <dt className="text-ink/60 text-sm mt-1">Happy clients</dt>
              </div>
              <div className="py-6 px-2">
                <dd className="stat-number font-display font-extrabold uppercase text-4xl md:text-6xl">
                  <span data-count="6">6</span>
                </dd>
                <dt className="text-ink/60 text-sm mt-1">Services offered</dt>
              </div>
            </dl>
          </div>
        </section>

        <section id="journey" className="py-24 md:py-36 overflow-hidden">
          <div className="wrap">
            <p className="flex items-center justify-center gap-4 text-[11px] md:text-xs font-semibold uppercase tracking-[.32em] text-white/40">
              <span
                className="h-px w-8 md:w-10 bg-lime/60"
                aria-hidden="true"
              />
              2022 — now
              <span
                className="h-px w-8 md:w-10 bg-lime/60"
                aria-hidden="true"
              />
            </p>
            <h2 className="h2 split reveal text-center mt-5">
              <Words text="The road so far" />
            </h2>
            <Journey />
          </div>
        </section>

        <section className="paper bg-lime text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32 overflow-hidden">
          <div className="wrap">
            <h2 className="h2 split reveal">
              <Words text="My toolbox" />
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Grab a tool and throw it.
            </p>
            <Toolbox />
          </div>
        </section>

        <section className="py-24 md:py-36 relative overflow-hidden">
          <div
            className="absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-violet/25 blur-[120px]"
            aria-hidden="true"
          />
          <FloatArt
            src={art("twist")}
            float={1}
            className="absolute right-[3%] bottom-8 w-20 md:w-32 opacity-80"
          />
          <div className="wrap relative">
            <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-12 lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.32em] text-white/40">
                  <span className="h-px w-8 bg-lime/60" aria-hidden="true" />
                  Working style
                </p>
                <h2 className="h2 split reveal mt-5">
                  <Words text="How I like to work" />
                </h2>
                <p className="mt-6 max-w-sm text-lg text-white/60">
                  Four rules I keep on every project — what you can expect from
                  me long before launch day.
                </p>
                <Magnetic>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mag mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 font-semibold text-ink"
                  >
                    Work with me <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>
              </div>
              <Principles />
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-36 overflow-hidden text-center relative"
        >
          <FloatArt
            src={art("molecule")}
            float={-1.2}
            className="absolute left-[5%] bottom-10 w-24 md:w-48"
          />
          <FloatArt
            src={art("plus")}
            float={1.4}
            className="absolute right-[6%] top-12 w-20 md:w-36"
          />
          <div className="wrap relative">
            <h2 className="split reveal font-display font-extrabold uppercase text-[13vw] md:text-[8vw] xl:text-[8rem] leading-[.9] tracking-[-.04em]">
              <Words text="Let's build something" />
            </h2>
            <Magnetic>
              <a
                href={`mailto:${SITE.email}`}
                className="mag inline-block mt-10 rounded-full bg-ink text-white font-semibold px-10 py-6 text-lg"
              >
                Start a conversation
              </a>
            </Magnetic>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
