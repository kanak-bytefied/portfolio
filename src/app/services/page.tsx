import type { Metadata } from "next";
import Image from "next/image";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import {
  MarqueeStrip,
  ServiceIndex,
  FlowSim,
  Estimator,
  FaqList,
  ModelCard,
} from "@/components/services/widgets";
import { MODELS, SERVICES } from "@/data/services";
import { art, SITE } from "@/data/site";
import { COMPARISON, COMPARISON_SECTION } from "@/data/home";
import { ServicesHeroFx } from "@/components/home/LoaderFx";
import { CheckIcon, CrossIcon } from "@/components/icons";

export const metadata: Metadata = { title: "SUMAN — Services" };

export default function ServicesPage() {
  return (
    <PageMotion>
      <ServicesHeroFx />
      <main id="top">
        <section
          id="hero"
          className="relative min-h-svh flex flex-col justify-start overflow-hidden hero-top-badge pb-16"
        >
          <div
            className="absolute -top-40 right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent-soft/30 blur-[130px]"
            aria-hidden="true"
          />
          {/* Orbit system sits behind the heading like the home hero knot:
              the full-width type runs over its left edge instead of being
              boxed into a grid column (which made the heading wrap/break).
              Sized with svh as well as vw: the square (and the chips that
              orbit outside it) can never run past the viewport bottom, even
              on short laptop windows. */}
          <div
            id="systemWrap"
            className="absolute right-[-18%] top-[12svh] w-[min(88vw,72svh)] md:right-[2%] md:top-[12svh] md:w-[min(44vw,80svh)] max-w-170 opacity-40 md:opacity-90"
          >
            <div id="system" className="relative aspect-square w-full">
              <div className="orbit w-full h-full" aria-hidden="true" />
              <div className="orbit w-[68%] h-[68%]" aria-hidden="true" />
              <Image
                id="core"
                src={art("gyro")}
                alt=""
                aria-hidden="true"
                width={520}
                height={520}
                priority
                className="absolute inset-[22%] w-[56%]"
              />
              <div id="moons">
                {SERVICES.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`moon absolute whitespace-nowrap rounded-full px-3 md:px-4 py-2 text-xs md:text-sm font-semibold ${i % 2 ? "bg-accent text-ink" : "bg-paper text-ink"}`}
                    style={{
                      left: `${50 + Math.cos((i / 6) * Math.PI * 2) * 40}%`,
                      top: `${50 + Math.sin((i / 6) * Math.PI * 2) * 40}%`,
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="wrap relative w-full">
            <h1
              className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem]"
              id="htitle"
            >
              <span className="block whitespace-nowrap">
                <Words text="Services" />
              </span>
              <span className="block whitespace-nowrap text-accent">
                <Words text="that earn" />
              </span>
              <span className="block whitespace-nowrap">
                <Words text="their keep" />
              </span>
            </h1>
            <div className="hfade mt-8">
              <p className="text-lg md:text-xl text-white/70 max-w-xl">
                Six things I do for founders and teams: automate the busywork,
                build the product and put it on a site people trust.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href="#list"
                    className="mag inline-block rounded-full bg-accent text-ink font-semibold px-7 py-4"
                  >
                    Explore services
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#estimate"
                    className="mag inline-block rounded-full border border-white/25 px-7 py-4"
                  >
                    Plan my project
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        <div className="relative py-10 overflow-hidden" aria-hidden="true">
          <MarqueeStrip />
        </div>

        <section
          id="list"
          className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32"
        >
          <div className="wrap">
            <h2 className="h2 split reveal max-w-4xl">
              <Words text="Pick the problem, I bring the build" />
            </h2>
            <div className="mt-14 grid lg:grid-cols-[17rem_1fr] gap-8 lg:gap-10">
              <ServiceIndex />
              <div id="blocks" className="space-y-6 md:space-y-10 min-w-0">
                {SERVICES.map((s) => (
                  <article
                    key={s.id}
                    id={s.id}
                    className="block-s scroll-mt-24 rounded-4xl overflow-hidden shadow-2xl shadow-black/10"
                    style={{ background: s.color, color: s.fg }}
                  >
                    <div className="p-6 md:p-8">
                      <h3 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">
                        {s.name}
                      </h3>
                      <p className="mt-3 text-xl max-w-xl opacity-90 leading-relaxed">
                        {s.headline}
                      </p>
                      <div className="mt-6 grid md:grid-cols-2 gap-6">
                        <ul>
                          {s.deliverables.map((g) => (
                            <li
                              key={g}
                              className="gi flex gap-2.5 py-2.5 border-b text-lg leading-relaxed"
                              style={{ borderColor: "rgba(127,127,127,.35)" }}
                            >
                              <CrossIcon className="h-4 w-4 text-accent" />
                              {g}
                            </li>
                          ))}
                        </ul>
                        <div className="rounded-xl p-2.5 space-y-1" style={{ background: "rgba(127,127,127,.15)" }}>
                          {s.visual.map((v) => (
                            <div
                              key={v}
                              className="mk rounded-lg bg-white text-ink px-2.5 py-1.5 flex items-center gap-2 text-xs font-medium"
                            >
                              <span className="w-2 h-2 rounded-full bg-accent-soft" />
                              {v}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-current px-3 py-1 text-xs font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="text-xs font-semibold">
                          Usually from{" "}
                          <b className="font-display text-xl">
                            {s.weeks} {s.weeks > 1 ? "weeks" : "week"}
                          </b>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="py-24 md:py-36">
          <div className="wrap">
            <FlowSim />
          </div>
        </section>

        <section
          id="estimate"
          className="paper bg-accent text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32 overflow-hidden"
        >
          <Estimator />
        </section>

        <section id="plans" className="py-24 md:py-36 overflow-hidden">
          <div className="wrap">
            <h2 className="h2 split reveal max-w-3xl">
              <Words text="Three ways to work together" />
            </h2>
            <div className="mt-12 grid md:grid-cols-3 gap-5" id="models">
              {MODELS.map((m) => (
                <ModelCard
                  key={m.name}
                  name={m.name}
                  sub={m.sub}
                  points={m.points}
                  cls={m.cls}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="compare"
          className="bg-ink py-20 md:py-28 overflow-hidden"
        >
          <div className="wrap">
            <h2 className="h2 split reveal max-w-4xl">
              <Words text={COMPARISON_SECTION.heading} />
            </h2>
            <p className="mt-4 text-lg text-body max-w-xl">
              {COMPARISON_SECTION.subtext}
            </p>
            <div className="mt-16 overflow-x-auto">
              <table
                className="w-full min-w-[56rem] table-fixed text-left text-base md:text-lg"
                id="cmp"
              >
                <caption className="sr-only">
                  Suman compared with a typical freelancer and an agency
                </caption>
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-white">
                    <th className="sticky left-0 z-20 w-[13rem] bg-ink py-4 pl-4 pr-4 text-left font-medium text-white md:w-[15rem]">
                      What you get
                    </th>
                    <th className="rounded-t-3xl bg-accent px-6 py-4 font-display text-lg font-bold text-ink">
                      SUMAN
                    </th>
                    <th className="px-6 py-4 font-display text-lg font-bold text-white">
                      Typical freelancer
                    </th>
                    <th className="px-6 py-4 font-display text-lg font-bold text-white">
                      Agency
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((r) => (
                    <tr
                      key={r[0]}
                      className="border-b border-[var(--color-border)] last:border-b-0"
                    >
                      <th className="sticky left-0 z-10 w-[13rem] bg-ink py-4 pl-4 pr-4 text-left align-top font-medium text-white text-[15px] leading-6 md:w-[15rem] md:text-base md:leading-7">
                        {r[0]}
                      </th>
                      <td className="w-[8.5rem] bg-accent px-6 py-4 font-semibold text-ink text-[15px] leading-6 md:w-[10rem] md:text-base md:leading-7">
                                <CheckIcon className="shrink-0 h-4 w-4 text-accent" /> {r[1]}
                      </td>
                      <td className="px-6 py-4 text-body">{r[2]}</td>
                      <td className="px-6 py-4 text-body">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32"
        >
          <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-12">
            <h2 className="h2 split reveal">
              <Words text="Before you ask" />
            </h2>
            <FaqList />
          </div>
        </section>

        <section
          id="contact"
          className="relative py-28 md:py-44 overflow-hidden text-center"
        >
          <FloatArt
            src={art("capsule")}
            float={1.3}
            className="absolute left-[6%] top-12 w-24 md:w-40"
          />
          <FloatArt
            src={art("gem")}
            float={-1.3}
            className="absolute right-[6%] bottom-12 w-24 md:w-44"
          />
          <div className="wrap relative">
            <h2 className="split reveal font-display font-extrabold uppercase text-[13vw] md:text-[8vw] xl:text-[8rem] leading-[.9] tracking-[-.04em]">
              <Words text="Not sure which one?" />
            </h2>
            <p className="mt-6 text-xl text-white/70 max-w-lg mx-auto">
              Describe the problem in two lines. I will tell you what is worth
              building and what is not.
            </p>
            <Magnetic>
              <a
                href={`mailto:${SITE.email}`}
                className="mag inline-block mt-10 rounded-full bg-accent text-ink font-semibold px-10 py-6 text-lg"
              >
                Tell me the problem
              </a>
            </Magnetic>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}

