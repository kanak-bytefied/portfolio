import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageMotion, { Words } from "@/components/motion/anim";
import { HeroTitleDriftFx } from "@/components/home/LoaderFx";
import FloatArt from "@/components/motion/FloatArt";
import { BeforeAfter, CaseFx, ChapterNav } from "@/components/case/widgets";
import { CASES, getCase } from "@/data/cases";
import { art, shot, SITE } from "@/data/site";
import Button from "@/components/Button";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  return { title: c ? `SUMAN — ${c.name} case study` : "SUMAN — Case study" };
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const idx = CASES.indexOf(c);
  const next = CASES[(idx + 1) % CASES.length];
  const prev = CASES[(idx - 1 + CASES.length) % CASES.length];

  return (
    <PageMotion>
      <CaseFx />
      <HeroTitleDriftFx />
      <ChapterNav />
      <main id="top">
        <section id="hero" className="relative overflow-hidden hero-top pb-16">
          <div
            className="absolute -top-40 left-1/3 w-[50vw] h-[50vw] rounded-full bg-accent-soft/30 blur-[130px]"
            aria-hidden="true"
          />
          <FloatArt
            src={art(c.heroArt)}
            float={1.2}
            className="absolute right-[2%] top-24 w-28 md:w-64"
          />
          <div className="wrap relative">
            <Link
              href="/case-study"
              className="hfade inline-block rounded-full border border-white/20 px-5 py-2 text-sm"
            >
              All case studies
            </Link>
            {/* mt-5 (not mt-8): the hero-top plus the 38px back-link pill puts
                this heading at 170px — the same y as the home heading. */}
            <h1
              className="split font-display font-extrabold uppercase leading-[.86] tracking-[-.045em] text-[10vw] md:text-[10.4vw] xl:text-[8rem] mt-5"
              id="htitle"
            >
              <Words text={c.name} />
            </h1>
            <p className="hfade mt-4 text-2xl md:text-4xl font-display font-bold text-accent max-w-3xl">
              {c.headline}
            </p>
            <dl className="hfade mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/15 pt-6">
              <div>
                <dt className="text-white/50 text-sm">Type</dt>
                <dd className="text-lg font-semibold mt-1">{c.type}</dd>
              </div>
              <div>
                <dt className="text-white/50 text-sm">Year</dt>
                <dd className="text-lg font-semibold mt-1">{c.year}</dd>
              </div>
              <div>
                <dt className="text-white/50 text-sm">Timeline</dt>
                <dd className="text-lg font-semibold mt-1">{c.timeline}</dd>
              </div>
              <div>
                <dt className="text-white/50 text-sm">My role</dt>
                <dd className="text-lg font-semibold mt-1">{c.role}</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="wrap">
          <div id="cover" className="rounded-4xl overflow-hidden shadow-2xl">
            <img
              src={shot(c.slug)}
              alt={`${c.name} screen`}
              className="w-full"
            />
          </div>
        </div>

        <section id="brief" className="chap py-24 md:py-36">
          <div className="wrap">
            <p className="pov split font-display font-bold text-3xl md:text-6xl leading-[1.1] tracking-tight max-w-5xl">
              <Words text={c.brief} />
            </p>
            <p className="mt-10 text-xl text-white/70 max-w-2xl">
              {c.builtLong}
            </p>
          </div>
        </section>

        <section
          id="before"
          className="chap paper bg-paper text-ink rounded-4xl md:rounded-[3rem] py-24 md:py-32"
        >
          <div className="wrap">
            <h2 className="h2 split reveal">
              <Words text="Before and after" />
            </h2>
            <p className="mt-4 text-lg text-ink/60">
              Drag across the picture to compare the old way with the new
              screen.
            </p>
            <BeforeAfter slug={c.slug} name={c.name} />
          </div>
        </section>

        <section id="system" className="chap py-24 md:py-36">
          <div className="wrap">
            <h2 className="h2 split reveal">
              <Words text="How it works" />
            </h2>
            <div
              id="flow"
              className="mt-14 flex flex-col md:flex-row md:items-center"
            >
              {c.flowNodes.map((n, i) => (
                <div key={n} className="contents">
                  {i > 0 && (
                    <div
                      className="wire w-1 h-8 self-center md:w-auto md:h-1 md:flex-1 md:min-w-4"
                      aria-hidden="true"
                    >
                      <i />
                    </div>
                  )}
                  <div className="node rounded-2xl border border-white/20 px-5 py-6 md:w-40 shrink-0 text-center font-display font-bold text-lg">
                    {n}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {c.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/30 px-5 py-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="build"
          className="chap bg-accent-soft rounded-4xl md:rounded-[3rem] py-24 md:py-32 overflow-hidden relative"
        >
          <FloatArt
            src={art(c.buildArt)}
            float={-1}
            className="absolute right-[4%] top-10 w-24 md:w-48"
          />
          <div className="wrap relative">
            <h2 className="h2 split reveal">
              <Words text="What I built" />
            </h2>
            <div id="feats" className="mt-12 grid sm:grid-cols-2 gap-4">
              {c.features.map((f, i) => (
                <div
                  key={f}
                  className={`ft rounded-4xl ${i % 2 === 0 ? "bg-ink" : "bg-paper text-ink"} p-8 min-h-40 flex items-end`}
                >
                  <h3 className="font-display font-bold text-2xl md:text-3xl">
                    {f}
                  </h3>
                </div>
              ))}
            </div>
            <ol id="phases" className="mt-14 grid md:grid-cols-4 gap-6">
              {c.phases.map((ph) => (
                <li
                  key={ph.name}
                  className="ph border-t-2 border-white/40 pt-4"
                >
                  <b className="font-display text-2xl">{ph.name}</b>
                  <div className="text-accent text-sm mt-1">{ph.when}</div>
                  <p className="mt-2 text-white/80">{ph.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="results" className="chap py-24 md:py-36">
          <div className="wrap">
            <h2 className="h2 split reveal">
              <Words text="The result" />
            </h2>
            <div id="mets" className="mt-12 grid md:grid-cols-3 gap-4">
              {c.metrics.map((m) => (
                <div key={m.label} className="met rounded-4xl bg-panel p-7">
                  <h3 className="font-semibold text-lg">{m.label}</h3>
                  <p className="font-display font-extrabold text-6xl text-accent mt-3">
                    <span data-count={m.value}>{m.value}</span>
                  </p>
                  <p className="text-white/50">{m.suffix}</p>
                  <div className="mt-6 space-y-2 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-white/50">Before</span>
                      <div className="flex-1">
                        <i
                          className="mbar block h-3 rounded-full bg-white/25 origin-left"
                          style={{ width: `${m.beforePct}%` }}
                        />
                      </div>
                      <b>{m.before}</b>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-white/50">After</span>
                      <div className="flex-1">
                        <i
                          className="mbar block h-3 rounded-full bg-accent-soft origin-left"
                          style={{ width: `${m.afterPct}%` }}
                        />
                      </div>
                      <b>{m.after}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-16 text-white/50">What I learned</p>
            <p className="split reveal font-display font-bold text-3xl md:text-5xl leading-tight max-w-4xl mt-3">
              <Words text={c.lesson} />
            </p>
            <div className="mt-10">
              <p className="text-sm opacity-50">
                Concept project with sample figures. Swap in your real client
                work.
              </p>
            </div>
          </div>
        </section>

        <section className="paper bg-accent text-ink rounded-4xl md:rounded-[3rem] overflow-hidden">
          <Link
            href={`/case-study/${next.slug}`}
            data-cur="Next"
            className="view group block py-20 md:py-28"
          >
            <div className="wrap flex flex-wrap items-center justify-between gap-8">
              <div>
                <p className="text-ink/60">Next case study</p>
                <p className="font-display font-extrabold text-6xl md:text-9xl tracking-tight transition-[letter-spacing] duration-500 group-hover:tracking-wide">
                  {next.name}
                </p>
              </div>
              <img
                src={shot(next.slug)}
                alt=""
                aria-hidden="true"
                className="w-full md:w-1/3 rounded-2xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </Link>
          <div className="wrap pb-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href={`/case-study/${prev.slug}`}>Previous: {prev.name}</Link>
            <Button variant="dark" size="sm" href={`mailto:${SITE.email}`}>
              Start a project like this
            </Button>
          </div>
        </section>
      </main>
    </PageMotion>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center text-white/50">
          Loading…
        </div>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

