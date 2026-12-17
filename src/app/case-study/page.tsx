import type { Metadata } from "next";
import PageMotion, { Words } from "@/components/motion/anim";
import FloatArt, { Magnetic } from "@/components/motion/FloatArt";
import { CaseList } from "@/components/case/widgets";
import { HeroTitleDriftFx } from "@/components/home/LoaderFx";
import { art } from "@/data/site";

export const metadata: Metadata = { title: "SUMAN â€” Case studies" };

export default function CaseStudyIndexPage() {
  return (
    <PageMotion>
      <HeroTitleDriftFx />
      <main id="top">
        <section
          id="hero"
          className="relative min-h-svh flex flex-col justify-start overflow-hidden hero-top-badge pb-16"
        >
          <div
            className="absolute -top-40 right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent-soft/30 blur-[130px]"
            aria-hidden="true"
          />
          {/* Art sits behind/right of the full-width heading like the home hero
              knot, so the type runs over it instead of being boxed into a grid
              column. Height-capped with svh so it never runs past the fold. */}
          <div className="hero-art absolute right-[-18%] top-[10%] w-[min(88vw,72svh)] md:right-[-4%] md:top-[8%] md:w-[min(52vw,80svh)] max-w-205 opacity-40 md:opacity-90">
            <div className="relative aspect-square w-full">
              <FloatArt
                src={art("discs")}
                float={0.8}
                className="absolute inset-0 w-full"
              />
              <FloatArt
                src={art("plus")}
                float={-1.4}
                className="absolute -left-4 top-6 w-24"
              />
              <FloatArt
                src={art("bumpy")}
                float={1.6}
                className="absolute right-0 bottom-4 w-28"
              />
            </div>
          </div>
          <div className="wrap relative w-full">
            <h1
              className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem]"
              id="htitle"
            >
              <span className="block whitespace-nowrap">
                <Words text="The story" />
              </span>
              <span className="block whitespace-nowrap text-accent">
                <Words text="behind" />
              </span>
              <span className="block whitespace-nowrap">
                <Words text="the build" />
              </span>
            </h1>
            <p className="hfade mt-8 text-xl text-white/70 max-w-xl">
              Twelve projects, each with the problem, the old way, the system I
              built and what changed.
            </p>
            <Magnetic className="hfade mt-8">
              <a
                href="#list"
                className="mag inline-block rounded-full bg-accent text-ink font-semibold px-8 py-4"
              >
                Read the case studies
              </a>
            </Magnetic>
          </div>
        </section>

        <section id="list" className="pb-28 pt-10">
          <div className="wrap">
            <h2 className="h2 split reveal">
              <Words text="Pick a case" />
            </h2>
            <CaseList />
          </div>
        </section>
      </main>
    </PageMotion>
  );
}

