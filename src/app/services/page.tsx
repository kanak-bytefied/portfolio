import type { Metadata } from "next";
import Image from "next/image";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import { MarqueeStrip, ServiceIndex, FlowSim, Estimator, FaqList } from "@/components/services/widgets";
import { MODELS, SERVICES } from "@/data/services";
import { art, SITE } from "@/data/site";
import { ServicesHeroFx } from "@/components/home/LoaderFx";
import { HeroCanvas } from "@/components/home/widgets";

export const metadata: Metadata = { title: "SUMAN — Services" };

export default function ServicesPage() {
  return (
    <PageMotion>
      <ServicesHeroFx />
      <main id="top">
        <section id="hero" className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16">
          {/* Dot/particle canvas, same as home hero: drifts behind content,
              lime lines reach to the cursor, violet lines link neighbors. */}
          <HeroCanvas />
          <div className="absolute -left-40 top-0 w-[50vw] h-[50vw] rounded-full bg-violet/30 blur-[130px]" aria-hidden="true" />
          <div className="wrap relative w-full grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
            <div>
              <h1 className="split font-display font-extrabold uppercase leading-[.88] tracking-[-.045em] text-[13vw] md:text-[9vw] lg:text-[6.4rem]" id="htitle">
                <span className="block"><Words text="Services" /></span>
                <span className="block text-lime"><Words text="that earn" /></span>
                <span className="block"><Words text="their keep" /></span>
              </h1>
              <p className="hfade mt-8 text-lg md:text-xl text-white/70 max-w-xl">
                Six things I do for founders and teams: automate the busywork, build the product and put it on a site people trust.
              </p>
              <div className="hfade mt-8 flex flex-wrap gap-3">
                <Magnetic><a href="#list" className="mag inline-block rounded-full bg-lime text-ink font-semibold px-7 py-4">Explore services</a></Magnetic>
                <Magnetic><a href="#estimate" className="mag inline-block rounded-full border border-white/25 px-7 py-4">Plan my project</a></Magnetic>
              </div>
            </div>
            <div id="system" className="relative aspect-square w-full max-w-[520px] mx-auto">
              <div className="orbit w-[100%] h-[100%]" aria-hidden="true" />
              <div className="orbit w-[68%] h-[68%]" aria-hidden="true" />
              <Image id="core" src={art("gyro")} alt="" aria-hidden="true" width={520} height={520} priority className="absolute inset-[22%] w-[56%]" />
              <div id="moons">
                {SERVICES.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`moon absolute opacity-0 whitespace-nowrap rounded-full px-3 md:px-4 py-2 text-xs md:text-sm font-semibold ${i % 2 ? "bg-lime text-ink" : "bg-paper text-ink"}`}
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%,-50%)",
                    }}
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="relative py-10 overflow-hidden" aria-hidden="true">
          <MarqueeStrip />
        </div>

        <section id="list" className="paper bg-paper text-ink rounded-[2rem] md:rounded-[3rem] py-24 md:py-32">
          <div className="wrap">
            <h2 className="h2 split reveal max-w-4xl"><Words text="Pick the problem, I bring the build" /></h2>
            <div className="mt-14 grid lg:grid-cols-[16rem_1fr] gap-10">
              <ServiceIndex />
              <div id="blocks" className="space-y-6 md:space-y-10 min-w-0">
                {SERVICES.map((s) => (
                  <article key={s.id} id={s.id} className="block-s scroll-mt-24 rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10" style={{ background: s.color, color: s.fg }}>
                    <div className="p-7 md:p-12">
                      <h3 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">{s.name}</h3>
                      <p className="mt-4 text-xl max-w-xl opacity-80">{s.headline}</p>
                      <div className="mt-8 grid md:grid-cols-2 gap-8">
                        <ul>
                          {s.deliverables.map((g) => (
                            <li key={g} className="gi flex gap-3 py-3 border-b" style={{ borderColor: "rgba(127,127,127,.35)" }}>
                              <span>✳</span>{g}
                            </li>
                          ))}
                        </ul>
                        <div className="rounded-2xl p-5 space-y-2" style={{ background: "rgba(127,127,127,.18)" }}>
                          {s.visual.map((v, i) => (
                            <div key={v} className="mk rounded-xl bg-white text-[#0D1321] px-4 py-3 flex items-center gap-3 shadow-lg" style={{ marginLeft: i * 12 }}>
                              <span className="w-2.5 h-2.5 rounded-full bg-[#7E3AF2]" />{v}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span key={t} className="rounded-full border border-current px-4 py-1.5 text-sm">{t}</span>
                          ))}
                        </div>
                        <div className="text-sm">
                          Usually from <b className="font-display text-2xl">{s.weeks} {s.weeks > 1 ? "weeks" : "week"}</b>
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

        <section id="estimate" className="paper bg-lime text-ink rounded-[2rem] md:rounded-[3rem] py-24 md:py-32 overflow-hidden">
          <Estimator />
        </section>

        <section id="plans" className="py-24 md:py-36 overflow-hidden">
          <div className="wrap">
            <h2 className="h2 split reveal max-w-3xl"><Words text="Three ways to work together" /></h2>
            <div className="mt-12 grid md:grid-cols-3 gap-5" id="models">
              {MODELS.map((m) => (
                <div key={m.name} className={`pop rounded-[2rem] p-8 ${m.cls}`}>
                  <h3 className="font-display font-extrabold text-3xl">{m.name}</h3>
                  <p className="mt-1 opacity-70">{m.sub}</p>
                  <ul className="mt-6 space-y-3">
                    {m.points.map((p) => <li key={p} className="flex gap-2"><span>✳</span>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="paper bg-paper text-ink rounded-[2rem] md:rounded-[3rem] py-24 md:py-32">
          <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-12">
            <h2 className="h2 split reveal"><Words text="Before you ask" /></h2>
            <FaqList />
          </div>
        </section>

        <section id="contact" className="relative py-28 md:py-44 overflow-hidden text-center">
          <FloatArt src={art("capsule")} float={1.3} className="absolute left-[6%] top-12 w-24 md:w-40" />
          <FloatArt src={art("gem")} float={-1.3} className="absolute right-[6%] bottom-12 w-24 md:w-44" />
          <div className="wrap relative">
            <h2 className="split reveal font-display font-extrabold uppercase text-[13vw] md:text-[8vw] xl:text-[8rem] leading-[.9] tracking-[-.04em]">
              <Words text="Not sure which one?" />
            </h2>
            <p className="mt-6 text-xl text-white/70 max-w-lg mx-auto">Describe the problem in two lines. I will tell you what is worth building and what is not.</p>
            <Magnetic>
              <a href={`mailto:${SITE.email}`} className="mag inline-block mt-10 rounded-full bg-lime text-ink font-semibold px-10 py-6 text-lg">
                Tell me the problem
              </a>
            </Magnetic>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
