import type { Metadata } from "next";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import { Wall, ProjectsBody } from "@/components/projects/widgets";
import { art, SITE } from "@/data/site";

export const metadata: Metadata = { title: "SUMAN — Projects" };

export default function ProjectsPage() {
  return (
    <PageMotion intro>
      <main id="top">
        <section id="hero" className="relative h-[100svh] min-h-[640px] overflow-hidden flex items-center justify-center text-center">
          <Wall />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,19,33,.94)_0%,rgba(13,19,33,.72)_45%,rgba(13,19,33,.35)_100%)]" aria-hidden="true" />
          <FloatArt src={art("spring")} float={1.2} className="absolute left-[3%] top-[16%] w-24 md:w-44" />
          <FloatArt src={art("ring")} float={-1.2} className="absolute right-[4%] bottom-[12%] w-24 md:w-40" />
          <div className="wrap relative">
            <h1 className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[17vw] md:text-[12vw] xl:text-[11rem]" id="htitle">
              <span className="block"><Words text="Work that" /></span>
              <span className="block text-lime"><Words text="ships" /></span>
            </h1>
            <p className="hfade mt-6 text-lg md:text-xl text-white/80 max-w-xl mx-auto">Twelve builds across AI automation, SaaS, web apps and websites.</p>
            <Magnetic className="hfade mt-8">
              <a href="#all" className="mag group inline-flex items-center gap-2.5 rounded-full bg-lime text-ink font-semibold px-8 py-4 shadow-xl shadow-black/25">
                Browse all projects
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
              </a>
            </Magnetic>
          </div>
        </section>

        <ProjectsBody />

        <section id="contact" className="relative py-28 md:py-40 overflow-hidden">
          <FloatArt src={art("spring")} float={1} className="absolute -right-10 md:right-[6%] top-10 w-40 md:w-80" />
          <div className="wrap relative">
            <p className="font-semibold uppercase tracking-[0.2em] text-sm text-lime">From browsing to building</p>
            <h2 className="split reveal font-display font-extrabold uppercase text-[12vw] md:text-[7.5vw] xl:text-[7rem] leading-[.9] tracking-[-.04em] mt-4">
              <span className="block"><Words text="Bring me the idea." /></span>
              <span className="block text-lime"><Words text="Leave with a plan." /></span>
            </h2>
            <p className="mt-8 text-xl text-white/70 max-w-2xl">You don&apos;t need exact specs or a technical brief. Tell me what&apos;s eating your time — or what you want to launch — and I&apos;ll map the build, fix the scope and quote it in writing before any code starts.</p>
            <ol className="mt-12 grid gap-4 md:grid-cols-3 list-none">
              <li className="rounded-3xl bg-panel p-7">
                <span aria-hidden="true" className="font-display text-2xl text-lime">✳</span>
                <h3 className="font-display font-bold text-2xl mt-4">Share the outcome</h3>
                <p className="mt-3 text-white/70">A few lines on the problem and the result you want. Plain language is enough — I&apos;ll ask the technical questions.</p>
              </li>
              <li className="rounded-3xl bg-panel p-7">
                <span aria-hidden="true" className="font-display text-2xl text-lime">✳</span>
                <h3 className="font-display font-bold text-2xl mt-4">Get scope + fixed quote</h3>
                <p className="mt-3 text-white/70">Within two working days you get the plan, timeline and price in writing. No code — and no commitment — until you approve it.</p>
              </li>
              <li className="rounded-3xl bg-panel p-7">
                <span aria-hidden="true" className="font-display text-2xl text-lime">✳</span>
                <h3 className="font-display font-bold text-2xl mt-4">Build, tested in the open</h3>
                <p className="mt-3 text-white/70">Short cycles with a live preview link and a written update every working day, plus 30 days of fixes after launch.</p>
              </li>
            </ol>
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <Magnetic>
                <a href={`mailto:${SITE.email}`} className="mag inline-block rounded-full bg-lime text-ink font-semibold px-10 py-6 text-lg">Start a project</a>
              </Magnetic>
              <p className="text-white/60">Replies within two working days. Fixed quote before any code starts.</p>
            </div>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
