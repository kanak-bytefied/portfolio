import Link from "next/link";
import Image from "next/image";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import {
  Lanyard,
  ChartBlock,
  ServiceCards,
  Marquees,
} from "@/components/home/widgets";
import WorkSection from "@/components/home/WorkSection";
import { ProcessPin, ReviewsGrid } from "@/components/home/ProcessReviews";
import { HomeFx, CtaKnotFx } from "@/components/home/LoaderFx";
import CopyEmailButton from "@/components/CopyEmailButton";
import { COMPARISON, EXPERIENCE } from "@/data/home";
import { art, SITE } from "@/data/site";

export default function Home() {
  return (
    <PageMotion>
      <HomeFx />
      <main id="top">
        {/* HERO */}
        <section
          id="hero"
          className="relative min-h-svh flex flex-col justify-start overflow-hidden hero-top pb-16"
        >
          <div
            className="orb-3d"
            style={{
              top: "-12%",
              left: "-8%",
              width: "42vw",
              height: "42vw",
              background: "radial-gradient(circle at 40% 40%, #C8FF00, transparent 55%)",
              maxWidth: 520,
              maxHeight: 520,
            }}
            aria-hidden="true"
          />
          <div
            className="orb-3d"
            style={{
              top: "24%",
              right: "-12%",
              width: "34vw",
              height: "34vw",
              background: "radial-gradient(circle at 55% 50%, #D6FF45, transparent 55%)",
              maxWidth: 420,
              maxHeight: 420,
              animationDelay: "-2s",
            }}
            aria-hidden="true"
          />
          <div
            className="cube-3d"
            style={{
              top: "48%",
              left: "44%",
              opacity: 0.5,
            }}
            aria-hidden="true"
          >
            <div style={{ borderColor: "#C8FF00" }} />
            <div style={{ borderColor: "#D6FF45" }} />
            <div style={{ borderColor: "#F5F7F5" }} />
            <div style={{ borderColor: "#F5F7F5" }} />
            <div style={{ borderColor: "#A6B0A8" }} />
            <div style={{ borderColor: "#A6B0A8" }} />
          </div>
          <div className="wrap relative w-full text-center flex flex-col items-center">
            <p className="hfade inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm mb-6">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-lime animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-lime" />
              </span>
              Open for new projects
            </p>
            {/* Sizes fitted so the longest line ("software that", 7.93em wide
                measured) stays within .wrap at every breakpoint; nowrap on
                each line additionally prevents mid-phrase wraps (e.g. during
                font swap) from splitting the heading into 4+ visual lines. */}
            <h1
              className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem] flex flex-col items-center"
              id="htitle"
            >
              <span className="block whitespace-nowrap">
                <Words text="I build" />
              </span>
              <span className="block whitespace-nowrap text-lime">
                <Words text="software that" />
              </span>
              <span className="block whitespace-nowrap">
                <Words text="works alone" />
              </span>
            </h1>
            <div className="hfade mt-8 text-center">
              <p className="text-lg md:text-xl text-white/70 max-w-xl mx-auto">
                I&apos;m <span className="bg-lime text-ink px-2 py-0.5 rounded">Suman</span>, a developer for <span className="bg-lime text-ink px-2 py-0.5 rounded">AI automation</span>, full stack web apps and SaaS. Tell me your problem, I&apos;ll build the system.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Magnetic>
                  <a
                    href="#work"
                    className="mag inline-block rounded-full bg-lime text-ink font-semibold px-7 py-4"
                  >
                    See selected work
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#contact"
                    className="mag inline-block rounded-full border border-white/25 px-7 py-4"
                  >
                    Start a project
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        <Marquees />

        {/* ABOUT */}
        <section
          id="about"
          className="paper overflow-hidden bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-36"
        >
          <div className="wrap">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-14 items-start">
              <Lanyard />
              <div>
                <h2 className="h2 split reveal">
                  <Words text="A developer who thinks like your operations team" />
                </h2>
                <p className="mt-8 text-lg md:text-xl font-medium text-ink/70 max-w-2xl">
                  I design, code and deploy the whole thing: the website people
                  see, the product behind the login and the automations that run
                  at 3 a.m. One person who owns it from first call to launch
                  day.
                </p>
                <dl className="mt-12 grid grid-cols-4 border-y border-ink/15 divide-x divide-ink/15 text-center">
                  <div className="py-6 px-2">
                    <dd className="stat-number font-display font-extrabold uppercase text-4xl md:text-6xl">
                      <span data-count="780">780</span>+
                    </dd>
                    <dt className="text-ink/60 text-sm mt-1">
                      Projects shipped
                    </dt>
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
                      <span data-count="87">87</span>%
                    </dd>
                    <dt className="text-ink/60 text-sm mt-1">Repeat clients</dt>
                  </div>
                </dl>
                <ol className="mt-4" id="exp">
                  {EXPERIENCE.map((e) => (
                    <li
                      key={e.title}
                      className="exp grid sm:grid-cols-[9rem_1fr] gap-1 py-5 border-b border-ink/10 last:border-b-0"
                    >
                      <span className="text-violet font-semibold">
                        {e.when}
                      </span>
                      <span>
                        <b className="block">{e.title}</b>
                        <span className="text-ink/60">{e.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <ChartBlock />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24 md:py-36">
          <div className="wrap">
            <div className="grid md:grid-cols-[1fr_20rem] gap-6 items-end mb-14">
              <h2 className="h2 split reveal">
                <Words text="My Services" />
              </h2>
              <p className="text-white/60">
                Six ways I can help — pick a card to see the full details.
              </p>
            </div>
            <ServiceCards />
          </div>
        </section>

        {/* POINT OF VIEW */}
        <section className="relative py-32 md:py-52">
          <FloatArt
            src={art("cube")}
            float={1.6}
            className="absolute left-[3%] top-10 w-24 md:w-40"
          />
          <FloatArt
            src={art("blob")}
            float={-1.6}
            className="absolute right-[5%] bottom-10 w-24 md:w-44"
          />
          <div className="wrap relative">
            <p className="pov split font-display font-bold text-[2rem] leading-[1.12] md:text-6xl md:leading-[1.08] tracking-tight max-w-5xl mx-auto text-center">
              <Words text="Looks aren't enough. Your website should bring you customers — even while you sleep." />
            </p>
          </div>
        </section>

        {/* WORK */}
        <section
          id="work"
          className="paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-36"
        >
          <div className="wrap">
            <h2 className="h2 split reveal mb-4">
              <Words text="Selected work, with the story behind it" />
            </h2>
            <p className="text-ink/60 text-lg mb-14 max-w-xl">
              Four builds. Each card stacks as you scroll. Open one to read the
              problem, the build and the result.
            </p>
            <WorkSection />
            <Magnetic>
              <Link
                href="/projects"
                className="mag inline-block mt-6 rounded-full bg-ink text-white font-semibold px-8 py-4"
              >
                View all projects
              </Link>
            </Magnetic>
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="py-24 md:py-36">
          <div className="wrap">
            <h2 className="h2 split reveal max-w-4xl">
              <Words text="Why clients switch to me" />
            </h2>
            <div className="mt-12 grid md:grid-cols-3 gap-4">
              <div className="pop rounded-3xl bg-panel p-7">
                <p className="text-white/45 line-through">
                  &ldquo;My developer disappeared.&rdquo;
                </p>
                <p className="mt-4 text-xl font-semibold">
                  You get a written update every working day, even when the news
                  is small.
                </p>
              </div>
              <div className="pop rounded-3xl bg-violet p-7">
                <p className="text-white/60 line-through">
                  &ldquo;It broke after launch.&rdquo;
                </p>
                <p className="mt-4 text-xl font-semibold">
                  30 days of free fixes, plus docs so anyone can maintain it.
                </p>
              </div>
              <div className="pop rounded-3xl bg-lime text-ink p-7">
                <p className="text-ink/50 line-through">
                  &ldquo;The price kept growing.&rdquo;
                </p>
                <p className="mt-4 text-xl font-semibold">
                  Fixed scope and fixed quote before I write a line of code.
                </p>
              </div>
            </div>
            <div className="mt-16 overflow-x-auto">
              <table className="w-full min-w-160 text-left" id="cmp">
                <caption className="sr-only">
                  Suman compared with a typical freelancer and an agency
                </caption>
                <thead>
                  <tr className="text-white/50">
                    <th className="py-4 font-medium">What you get</th>
                    <th className="rounded-t-3xl bg-lime text-ink px-6 font-display text-2xl">
                      SUMAN
                    </th>
                    <th className="px-6 font-medium">Typical freelancer</th>
                    <th className="px-6 font-medium">Agency</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((r, i) => (
                    <tr key={r[0]} className="border-b border-white/10">
                      <th className="py-5 pr-4 font-medium">{r[0]}</th>
                      <td
                        className={`bg-lime text-ink font-semibold px-6 ${i === COMPARISON.length - 1 ? "rounded-b-3xl" : ""}`}
                      >
                        <span className="tick inline-block">✓ {r[1]}</span>
                      </td>
                      <td className="px-6 text-white/55">{r[2]}</td>
                      <td className="px-6 text-white/55">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <ProcessPin />

        {/* REVIEWS */}
        <ReviewsGrid />

        {/* Knot tween must be created after ProcessPin's pin-spacer (see CtaKnotFx) */}
        <CtaKnotFx />

        {/* CTA */}
        <section
          id="contact"
          className="paper relative bg-lime text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-40 overflow-hidden"
        >
          <Image
            id="ctaknot"
            src={art("knot")}
            alt=""
            aria-hidden="true"
            width={560}
            height={560}
            className="absolute -right-40 -bottom-40 w-140 max-w-[90vw]"
          />
          <div className="wrap relative">
            <h2 className="split reveal font-display font-extrabold uppercase text-[14vw] md:text-[9vw] xl:text-[8.5rem] leading-[.88] tracking-[-.04em]">
              <span className="block">
                <Words text="Got an idea? Let's ship it." />
              </span>
            </h2>
            <p className="mt-8 text-xl max-w-lg">
              Tell me what eats your time or what you want to sell. You get a
              plan and a quote within two working days.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 items-center">
              <Magnetic>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mag inline-block rounded-full bg-ink text-white font-semibold px-10 py-6 text-lg"
                >
                  Start a project
                </a>
              </Magnetic>
              <Magnetic>
                <CopyEmailButton />
              </Magnetic>
            </div>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
