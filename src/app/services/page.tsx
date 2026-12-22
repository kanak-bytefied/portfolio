import type { CSSProperties } from "react";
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
import ServicesHeroCard from "@/components/services/ServicesHeroCard";
import { MODELS, SERVICES } from "@/data/services";
import { art, HERO_PROOF, SITE } from "@/data/site";
import { COMPARISON, COMPARISON_SECTION } from "@/data/home";
import { ServicesHeroFx } from "@/components/home/LoaderFx";
import { CheckIcon, CrossIcon } from "@/components/icons";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "SUMAN — Services" };

export default function ServicesPage() {
  return (
    <PageMotion>
      <ServicesHeroFx />
      <main id="top">
        <section
          id="hero"
          className="bg-ink text-white relative flex flex-col justify-start overflow-hidden pt-[5rem] pb-0 md:min-h-svh md:justify-center md:pt-[7rem] md:pb-16"
        >
          <div
            className="bg-grid pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />
          <div className="wrap relative z-10 w-full">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
                <h1
                  className="h-display h1 flex flex-col items-center text-white lg:items-start"
                  id="htitle"
                >
                  <span
                    className="rise hl"
                    style={{ "--i": 0 } as CSSProperties}
                  >
                    <span>Services</span>
                  </span>
                  <span
                    className="rise hl"
                    style={{ "--i": 1 } as CSSProperties}
                  >
                    <span className="text-accent">that earn</span>
                  </span>
                  <span
                    className="rise hl"
                    style={{ "--i": 2 } as CSSProperties}
                  >
                    <span>their keep</span>
                  </span>
                </h1>

                <div className="hfade mt-5 w-full text-center md:mt-8 lg:text-left">
                  <p className="mx-auto max-w-sm text-base leading-relaxed text-body md:max-w-xl md:text-xl md:leading-7 lg:mx-0">
                    Six things I do for founders and teams: automate the
                    busywork, build the product and put it on a site people
                    trust.
                  </p>
                  <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:mt-8 md:flex md:justify-center lg:flex lg:flex-wrap lg:items-center lg:justify-start">
                    <Magnetic>
                      <Button
                        href="#list"
                        className="mag max-md:min-h-12 max-md:px-4 max-md:text-[15px]"
                        arrowClassName="max-md:hidden"
                      >
                        Explore services
                      </Button>
                    </Magnetic>
                    <Magnetic>
                      <Button
                        variant="ghost"
                        href="#estimate"
                        className="mag text-white max-md:min-h-12 max-md:px-4 max-md:text-[15px]"
                        arrowClassName="max-md:hidden"
                      >
                        Plan my project
                      </Button>
                    </Magnetic>
                  </div>
                </div>

                <div className="hfade mt-5 flex min-w-0 items-center gap-3 pr-14 text-left md:mt-4 md:pr-0">
                  <Image
                    src={HERO_PROOF.avatarSrc}
                    alt={HERO_PROOF.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-full object-cover object-center ring-2 ring-accent"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-[15px] text-white">
                      {HERO_PROOF.name}
                    </p>
                    <p className="line-clamp-2 text-sm text-body md:line-clamp-none">
                      {HERO_PROOF.roleLine}
                    </p>
                  </div>
                </div>

                <div className="hfade mt-5 flex flex-wrap justify-center gap-2 lg:hidden">
                  {SERVICES.map((s, i) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                        i % 2
                          ? "border-accent bg-accent text-ink"
                          : "border-white/15 bg-panel text-white"
                      }`}
                    >
                      {s.short}
                    </a>
                  ))}
                </div>
              </div>

              <div className="hidden lg:col-span-5 lg:block">
                <ServicesHeroCard />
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
              <Button href={`mailto:${SITE.email}`} className="mag mt-10">
                Tell me the problem
              </Button>
            </Magnetic>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}

