import {
  SiFiverr,
  SiUpwork,
  SiWhatsapp,
} from "react-icons/si";
import Link from "next/link";
import Image from "next/image";
import PageMotion, { Words } from "@/components/motion/anim";
import { Magnetic } from "@/components/motion/FloatArt";
import { ServiceCards, EngagementModels, TechTools } from "@/components/home/widgets";
import TrustStrip from "@/components/home/TrustStrip";
import WorkSection from "@/components/home/WorkSection";
import { ProcessPin, ReviewsGrid } from "@/components/home/ProcessReviews";
import { SectionHeader } from "@/components/home/SectionHeader";
import { SectionEyebrow } from "@/components/home/SectionEyebrow";
import HeroTerminal from "@/components/home/HeroTerminal";
import HeroPipelineRibbon from "@/components/home/HeroPipelineRibbon";
import { HomeFx } from "@/components/home/LoaderFx";
import CopyEmailButton from "@/components/CopyEmailButton";
import { FaqList } from "@/components/services/widgets";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import {
  HERO_STATUS,
  WHY_CLIENTS_SWITCH,
  WHY_CLIENTS_SWITCH_SECTION,
  SERVICES_SECTION,
  HOME_ABOUT_SECTION,
  HOME_FAQ_INDICES,
  HOME_FAQ_SECTION,
  WORK_SECTION,
} from "@/data/home";
import { FAQ } from "@/data/services";
import {
  CONTACT_CHANNELS,
  HERO_PROOF,
  PREFER_CHAT_LABEL,
  hasRealValue,
  SITE,
  SITE_DESCRIPTION,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/data/site";

export default function Home() {
  const chatIcons: Record<string, typeof SiWhatsapp> = {
    whatsapp: SiWhatsapp,
    fiverr: SiFiverr,
    upwork: SiUpwork,
  };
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
  const contactChannels = CONTACT_CHANNELS.filter(
    (channel) => channel.id !== "email" && hasRealValue(channel.href),
  );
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
                <div className="mb-4 inline-flex h-9 items-center gap-2 rounded-full border border-white/15 px-3 text-sm font-medium text-white md:mb-6 md:h-auto md:px-4 md:py-2">
                  <span className="relative flex h-2 w-2 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {HERO_STATUS}
                </div>
                {/* Sizes fitted so the longest line ("software that", 7.93em wide
                    measured) stays within the left column at every lg breakpoint;
                    nowrap on each line additionally prevents mid-phrase wraps
                    (e.g. during font swap) from splitting the heading into 4+
                    visual lines. */}
                <h1
                  className="split flex flex-col items-center font-display text-[10vw] font-extrabold uppercase leading-[.86] tracking-[-.045em] md:text-[10.4vw] lg:items-start lg:text-[clamp(2.5rem,5vw,4.75rem)]"
                  id="htitle"
                >
                  <span className="block whitespace-nowrap">
                    <Words text="I build" />
                  </span>
                  <span className="block whitespace-nowrap text-accent">
                    <Words text="software that" />
                  </span>
                  <span className="block whitespace-nowrap">
                    <Words text="works alone" />
                  </span>
                </h1>
                <div className="hfade mt-5 w-full text-center md:mt-8 lg:text-left">
                  <p className="mx-auto max-w-sm text-base leading-relaxed text-body md:max-w-xl md:text-xl md:leading-7 lg:mx-0">
                    I&apos;m <span className="bg-accent text-ink px-2 py-0.5 rounded decoration-clone">Suman</span>, a developer for <span className="bg-accent text-ink px-2 py-0.5 rounded decoration-clone whitespace-nowrap">AI automation</span>, full stack web apps and SaaS, working with founders and growing teams. Tell me the problem and I&apos;ll build the system.
                  </p>
                  <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:mt-8 md:flex md:justify-center lg:flex lg:flex-wrap lg:items-center lg:justify-start">
                    <Magnetic>
                      <a
                        href="#work"
                        className="mag flex h-12 items-center justify-center rounded-full bg-accent px-4 text-[15px] font-semibold whitespace-nowrap text-ink md:px-7 lg:inline-block lg:h-auto lg:min-h-[44px] lg:w-auto lg:px-7 lg:py-4 lg:text-center lg:text-base lg:whitespace-normal"
                      >
                        See selected work
                      </a>
                    </Magnetic>
                    <Magnetic>
                      <a
                        href="#contact"
                        className="mag flex h-12 items-center justify-center rounded-full border border-white/25 bg-transparent px-4 text-[15px] font-semibold whitespace-nowrap text-white md:px-7 lg:inline-block lg:h-auto lg:min-h-[44px] lg:w-auto lg:px-7 lg:py-4 lg:text-center lg:text-base lg:font-normal lg:whitespace-normal lg:text-body"
                      >
                        Start a project
                      </a>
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
                <HeroTerminal />
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <TrustStrip />

        {/* SELECTED WORK */}
        <section
          id="work"
          className={`${theme.work.bg} ${theme.work.fg} py-14 md:py-28`}
        >
          <div className="wrap">
            <SectionHeader
              heading={WORK_SECTION.heading}
              subtext={WORK_SECTION.intro}
              linkHref={WORK_SECTION.linkHref}
              linkLabel={WORK_SECTION.linkLabel}
              index={WORK_SECTION.index}
              eyebrow={WORK_SECTION.eyebrow}
              theme="paper"
            />
            <WorkSection />
          </div>
        </section>

        {/* TESTIMONIALS (REVIEWS) */}
        <ReviewsGrid />

        {/* SERVICES */}
        <section
          id="services"
          className={`${theme.services.bg} ${theme.services.fg} py-14 md:py-28`}
        >
          <div className="wrap">
            <SectionHeader
              heading={SERVICES_SECTION.heading}
              subtext={SERVICES_SECTION.subtext}
              linkHref={SERVICES_SECTION.linkHref}
              linkLabel={SERVICES_SECTION.linkLabel}
              index={SERVICES_SECTION.index}
              eyebrow={SERVICES_SECTION.eyebrow}
              theme="paper"
            />
            <ServiceCards />
          </div>
        </section>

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
              linkHref={WHY_CLIENTS_SWITCH_SECTION.linkHref}
              linkLabel={WHY_CLIENTS_SWITCH_SECTION.linkLabel}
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
        <ProcessPin />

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
                <SectionEyebrow
                  index={HOME_ABOUT_SECTION.index}
                  label={HOME_ABOUT_SECTION.eyebrow}
                />
                <h2 className="h2 split reveal">
                  <Words text={HOME_ABOUT_SECTION.heading} />
                </h2>
                <p className="mt-8 text-lg md:text-xl font-medium text-body max-w-2xl">
                  {HOME_ABOUT_SECTION.body}
                </p>
                <div className="mt-10">
                  <Magnetic>
                    <Link
                      href={HOME_ABOUT_SECTION.moreLinkHref}
                      className="mag inline-block rounded-full bg-white text-ink font-semibold px-8 py-4"
                    >
                      {HOME_ABOUT_SECTION.moreLinkLabel}
                    </Link>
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
                <SectionEyebrow
                  index={HOME_FAQ_SECTION.index}
                  label={HOME_FAQ_SECTION.eyebrow}
                  theme="paper"
                />
                <h2 className="h2 split reveal">
                  <Words text={HOME_FAQ_SECTION.heading} />
                </h2>
              </div>
              <FaqList items={homeFaq} />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="contact"
          className={`relative ${theme.cta.bg} ${theme.cta.fg} py-14 md:py-28 overflow-hidden`}
        >
          <div className="wrap relative max-w-[720px] mx-auto">
            <h2 className="split reveal font-display font-extrabold uppercase text-[14vw] md:text-[9vw] xl:text-[8.5rem] leading-[.88] tracking-[-.04em] text-left">
              <span className="block">
                <Words text="Got an idea? Let's ship it." />
              </span>
            </h2>
            <p className="mt-8 text-xl max-w-lg text-left">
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
            {contactChannels.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
                <span className="text-ink font-semibold text-[16px] whitespace-nowrap">
                  {PREFER_CHAT_LABEL}
                </span>
                {contactChannels.map((channel) => {
                  const Icon = chatIcons[channel.id];
                  const showIcon = channel.id !== "fiverr";
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] font-bold text-ink text-[16px] whitespace-nowrap hover:underline transition-colors"
                    >
                      {showIcon && Icon && (
                        <Icon size={20} aria-hidden="true" className="shrink-0 text-ink" />
                      )}
                      <span className="text-[16px]">{channel.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
    </PageMotion>
  );
}


