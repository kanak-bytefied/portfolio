import type { Metadata } from "next";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import { CaseList } from "@/components/case/widgets";
import { RouteHeroFx, HeroTitleDriftFx } from "@/components/home/LoaderFx";
import { art } from "@/data/site";

export const metadata: Metadata = { title: "SUMAN — Case studies" };

export default function CaseStudyIndexPage() {
  return (
    <PageMotion>
      <RouteHeroFx />
      <HeroTitleDriftFx />
      <main id="top">
        <section id="hero" className="relative min-h-svh flex flex-col justify-start overflow-hidden hero-top-badge pb-16">
          <div className="absolute -right-40 top-0 w-[55vw] h-[55vw] rounded-full bg-violet/30 blur-[130px]" aria-hidden="true" />
          <div className="wrap relative w-full grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-center">
            <div>
              <h1 className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem]" id="htitle">
                <span className="block"><Words text="The story" /></span>
                <span className="block text-lime"><Words text="behind" /></span>
                <span className="block"><Words text="the build" /></span>
              </h1>
              <p className="hfade mt-8 text-xl text-white/70 max-w-lg">
                Twelve projects, each with the problem, the old way, the system I built and what changed.
              </p>
              <Magnetic className="hfade mt-8">
                <a href="#list" className="mag inline-block rounded-full bg-lime text-ink font-semibold px-8 py-4">Read the case studies</a>
              </Magnetic>
            </div>
            <div className="hero-art relative aspect-square w-full max-w-115 mx-auto">
              <FloatArt src={art("discs")} float={0.8} className="absolute inset-0 w-full" />
              <FloatArt src={art("plus")} float={-1.4} className="absolute -left-4 top-6 w-24" />
              <FloatArt src={art("bumpy")} float={1.6} className="absolute right-0 bottom-4 w-28" />
            </div>
          </div>
        </section>

        <section id="list" className="pb-28 pt-10">
          <div className="wrap">
            <h2 className="h2 split reveal"><Words text="Pick a case" /></h2>
            <CaseList />
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
