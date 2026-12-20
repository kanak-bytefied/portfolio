import type { CSSProperties } from "react";
import Image from "next/image";
import PageMotion, { Words } from "@/components/motion/anim";
import { Magnetic } from "@/components/motion/FloatArt";
import { EngagementModels, TechTools } from "@/components/home/widgets";
import TrackRecord from "@/components/home/TrackRecord";
import IndustrySection from "@/components/home/IndustrySection";
import WorkShowcase from "@/components/home/WorkShowcase";
import SmarterAI from "@/components/home/SmarterAI";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import { ProcessSection } from "@/components/home/ProcessSection";
import ContactCta from "@/components/home/ContactCta";
import ClientReviews from "@/components/home/ClientReviews";
import { SectionHeader } from "@/components/home/SectionHeader";
import HeroPipeline from "@/components/home/HeroPipeline";
import HeroPipelineRibbon from "@/components/home/HeroPipelineRibbon";
import { HomeFx } from "@/components/home/LoaderFx";
import Button from "@/components/Button";
import { FaqList } from "@/components/services/widgets";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import {
  WHY_CLIENTS_SWITCH,
  WHY_CLIENTS_SWITCH_SECTION,
  HOME_ABOUT_SECTION,
  HOME_FAQ_INDICES,
  HOME_FAQ_SECTION,
} from "@/data/home";
import { FAQ } from "@/data/services";
import {
  HERO_PROOF,
  hasRealValue,
  SITE,
  SITE_DESCRIPTION,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/data/site";

export default function Home() {
  const socials = SOCIAL_LINKS.filter((l) => hasRealValue(l.href)).map(
    (l) => l.href,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: SITE.name,
        email: SITE.email,
        description: SITE_DESCRIPTION,
        ...(hasRealValue(SITE_URL) ? { url: SITE_URL } : {}),
        ...(socials.length > 0 ? { sameAs: socials } : {}),
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        description: SITE_DESCRIPTION,
        ...(hasRealValue(SITE_URL) ? { url: SITE_URL } : {}),
      },
    ],
  };
  const homeFaq = HOME_FAQ_INDICES.map((i) => FAQ[i]);
  const theme = SECTION_THEME;
  return (
    <PageMotion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeFx />
      <main id="top">
        {/* HERO */}
        <section
          id="hero"
          className={`${theme.hero.bg} relative flex flex-col justify-start overflow-hidden pt-[5rem] pb-0 md:min-h-svh md:justify-center md:pt-[7rem] md:pb-16`}
        >
          <div
            className="bg-grid pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />
          <div className="wrap relative z-10 w-full">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
                {/* Prototype hero heading style (.h-display .h1, sentence case,
                    staggered line-rise reveal) with this site's own copy. */}
                <h1
                  className="h-display h1 flex flex-col items-center text-white lg:items-start"
                  id="htitle"
                >
                  <span className="rise hl" style={{ "--i": 0 } as CSSProperties}>
                    <span>I build</span>
                  </span>
                  <span className="rise hl" style={{ "--i": 1 } as CSSProperties}>
                    <span className="text-accent">software that</span>
                  </span>
                  <span className="rise hl" style={{ "--i": 2 } as CSSProperties}>
                    <span>works alone</span>
                  </span>
                </h1>
                <div className="hfade mt-5 w-full text-center md:mt-8 lg:text-left">
                  <p className="mx-auto max-w-sm text-base leading-relaxed text-body md:max-w-xl md:text-xl md:leading-7 lg:mx-0">
                    I&apos;m Suman, a developer for AI automation, full stack web apps and SaaS, working with founders and growing teams. Tell me the problem and I&apos;ll build the system.
                  </p>
                  <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:mt-8 md:flex md:justify-center lg:flex lg:flex-wrap lg:items-center lg:justify-start">
                    <Magnetic>
                      <Button
                        href="#work"
                        className="mag max-md:min-h-12 max-md:px-4 max-md:text-[15px]"
                        arrowClassName="max-md:hidden"
                      >
                        See selected work
                      </Button>
                    </Magnetic>
                    <Magnetic>
                      <Button
                        variant="ghost"
                        href="#contact"
                        className="mag text-white max-md:min-h-12 max-md:px-4 max-md:text-[15px]"
                        arrowClassName="max-md:hidden"
                      >
                        Start a project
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
                    <p className="font-medium text-[15px] text-white">{HERO_PROOF.name}</p>
                    <p className="line-clamp-2 text-sm text-body md:line-clamp-none">{HERO_PROOF.roleLine}</p>
                  </div>
                </div>
                <HeroPipelineRibbon />
              </div>
              <div className="hidden lg:col-span-5 lg:block">
                <HeroPipeline />
              </div>
            </div>
          </div>
        </section>


        {/* TRACK RECORD */}
        <TrackRecord />

        {/* INDUSTRY WINS / PROVEN SUCCESS */}
        <IndustrySection />

        {/* SELECTED WORK */}
        <WorkShowcase />

        {/* TESTIMONIALS (REVIEWS) */}
        <ClientReviews />

        {/* SMARTER DESIGN, SUPERCHARGED BY AI */}
        <SmarterAI />

        {/* SERVICES */}
        <ServicesShowcase />

        {/* WHY CLIENTS SWITCH */}
        <section
          id="why"
          className={`relative ${theme.whyMe.bg} ${theme.whyMe.fg} py-14 md:py-28`}
        >
          <div
            className="bg-grid pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
          />
          <div className="wrap relative z-10">
            <SectionHeader
              heading={WHY_CLIENTS_SWITCH_SECTION.heading}
              subtext={WHY_CLIENTS_SWITCH_SECTION.subtext}
              index={WHY_CLIENTS_SWITCH_SECTION.index}
              eyebrow={WHY_CLIENTS_SWITCH_SECTION.eyebrow}
            />
            <div className="grid md:grid-cols-3 gap-6">
              {WHY_CLIENTS_SWITCH.map((item, i) => (
                <article
                  key={item.label}
                  className="flex h-full flex-col rounded-3xl bg-panel border border-white/10 p-5"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <span
                      className="flex shrink-0 h-9 w-9 items-center justify-center rounded-full bg-accent text-ink font-display font-bold text-sm"
                    >
                      {i + 1}
                    </span>
                    <span className="italic text-[14px] leading-relaxed text-body">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-[18px] md:text-3xl text-white leading-snug">
                    {item.answer}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <ProcessSection />

        {/* ENGAGEMENT MODELS */}
        <EngagementModels />

        {/* TECH / TOOLS ROW */}
        <TechTools />

        {/* ABOUT */}
        <section
          id="about"
          className={`${theme.about.bg} ${theme.about.fg} overflow-hidden py-14 md:py-28`}
        >
          <div className="wrap">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-14 items-start">
              <figure className="relative m-0 overflow-hidden rounded-[2.5rem] bg-panel ring-1 ring-ink/10">
                <Image
                  src={HOME_ABOUT_SECTION.portraitSrc}
                  alt={HOME_ABOUT_SECTION.portraitAlt}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="aspect-[4/3] max-h-[280px] h-full w-full object-cover object-top"
                />
              </figure>
              <div>
                <h2 className="h2 split reveal">
                  <Words text={HOME_ABOUT_SECTION.heading} />
                </h2>
                <p className="mt-8 text-lg md:text-xl font-medium text-body max-w-2xl">
                  {HOME_ABOUT_SECTION.body}
                </p>
                <div className="mt-10">
                  <Magnetic>
                    <Button
                      variant="light"
                      href={HOME_ABOUT_SECTION.moreLinkHref}
                      className="mag"
                    >
                      {HOME_ABOUT_SECTION.moreLinkLabel}
                    </Button>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className={`${theme.faq.bg} ${theme.faq.fg} py-14 md:py-28`}
        >
          <div className="wrap">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12">
              <div>
                <h2 className="h2 split reveal">
                  <Words text={HOME_FAQ_SECTION.heading} />
                </h2>
              </div>
              <FaqList items={homeFaq} />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <ContactCta />
      </main>
    </PageMotion>
  );
}


