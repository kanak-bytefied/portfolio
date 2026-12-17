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
import { HomeFx } from "@/components/home/LoaderFx";
import CopyEmailButton from "@/components/CopyEmailButton";
import { FaqList } from "@/components/services/widgets";
import { SECTION_THEME } from "@/components/home/sectionTheme";
import {
  WHY_CLIENTS_SWITCH,
  WHY_CLIENTS_SWITCH_SECTION,
  HOME_ABOUT_SECTION,
  HOME_FAQ_INDICES,
  HOME_FAQ_SECTION,
  WORK_SECTION,
} from "@/data/home";
import { FAQ } from "@/data/services";
import {
  art,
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
          className={`${theme.hero.bg} relative min-h-svh flex flex-col justify-start overflow-hidden hero-top pb-16`}
        >
          <div
            className="orb"
            style={{
              top: "-12%",
              left: "-8%",
              width: "42vw",
              height: "42vw",
              background: "radial-gradient(circle at 40% 40%, var(--color-accent), transparent 55%)",
              maxWidth: 520,
              maxHeight: 520,
            }}
            aria-hidden="true"
          />
          <div
            className="orb"
            style={{
              top: "24%",
              right: "-12%",
              width: "34vw",
              height: "34vw",
              background: "radial-gradient(circle at 55% 50%, var(--color-accent-soft), transparent 55%)",
              maxWidth: 420,
              maxHeight: 420,
              animationDelay: "-2s",
            }}
            aria-hidden="true"
          />
          <div className="wrap relative w-full text-center flex flex-col items-center">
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
              <span className="block whitespace-nowrap text-accent">
                <Words text="software that" />
              </span>
              <span className="block whitespace-nowrap">
                <Words text="works alone" />
              </span>
            </h1>
            <div className="hfade mt-8 text-center">
              <p className="text-lg md:text-xl text-body max-w-xl mx-auto">
                I&apos;m <span className="bg-accent text-ink px-2 py-0.5 rounded">Suman</span>, a developer for <span className="bg-accent text-ink px-2 py-0.5 rounded">AI automation</span>, full stack web apps and SaaS, working with founders and growing teams. Tell me the problem and I&apos;ll build the system.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Magnetic>
                  <a
                    href="#work"
                    className="mag inline-block rounded-full bg-accent text-ink font-semibold px-7 py-4"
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
            <div className="hfade mt-4 flex min-w-0 items-center gap-3 text-left">
              <Image
                src={HERO_PROOF.avatarSrc}
                alt={HERO_PROOF.name}
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-full object-cover object-center ring-2 ring-accent"
              />
              <div className="min-w-0">
                <p className="font-medium text-white">{HERO_PROOF.name}</p>
                <p className="text-sm text-body">{HERO_PROOF.roleLine}</p>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <TrustStrip />

        {/* SELECTED WORK */}
        <section
          id="work"
          className={`${theme.work.bg} ${theme.work.fg} rounded-4xl md:rounded-[3rem] py-20 md:py-28`}
        >
          <div className="wrap">
            <h2 className="h2 split reveal mb-4">
              <Words text="Selected work, with the story behind it" />
            </h2>
            <p className="text-body-paper text-lg mb-14 max-w-xl">
              {WORK_SECTION.intro}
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

        {/* TESTIMONIALS (REVIEWS) */}
        <ReviewsGrid />

        {/* SERVICES */}
        <section
          id="services"
          className={`${theme.services.bg} ${theme.services.fg} py-20 md:py-28`}
        >
          <div className="wrap">
            <div className="mb-14">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h2 className="h2 split reveal">
                  <Words text="My Services" />
                </h2>
                <Link
                  href="/services"
                  className="inline-block rounded-full border border-ink px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  All services <span aria-hidden="true">â†’</span>
                </Link>
              </div>
              <p className="mt-4 md:mt-0 text-ink text-lg max-w-xl">
                Six ways I can help â€” pick a card to see the full details.
              </p>
            </div>
            <ServiceCards />
          </div>
        </section>

        {/* WHY CLIENTS SWITCH */}
        <section
          id="why"
          className={`${theme.whyMe.bg} ${theme.whyMe.fg} py-20 md:py-28`}
        >
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-14">
              <div>
                <h2 className="h2 split reveal max-w-4xl">
                  <Words text={WHY_CLIENTS_SWITCH_SECTION.heading} />
                </h2>
                <p className="mt-4 text-lg text-body max-w-xl">
                  {WHY_CLIENTS_SWITCH_SECTION.subtext}
                </p>
              </div>
              <Link
                href="/services#compare"
                className="inline-block rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                How I work <span aria-hidden="true">â†’</span>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {WHY_CLIENTS_SWITCH.map((item, i) => (
                <article
                  key={item.label}
                  className="flex h-full flex-col rounded-3xl bg-panel border border-white/10 p-8"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <span
                      className="flex shrink-0 h-9 w-9 items-center justify-center rounded-full bg-accent text-ink font-display font-bold text-sm"
                    >
                      {i + 1}
                    </span>
                    <span className="italic text-[15px] leading-relaxed text-body">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-white leading-snug">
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
          className={`${theme.about.bg} ${theme.about.fg} overflow-hidden rounded-4xl md:rounded-[3rem] py-20 md:py-28`}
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
                  className="aspect-square h-full w-full object-cover"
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
          className={`${theme.faq.bg} ${theme.faq.fg} py-20 md:py-28`}
        >
          <div className="wrap">
            <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-12">
              <h2 className="h2 split reveal">
                <Words text={HOME_FAQ_SECTION.heading} />
              </h2>
              <FaqList items={homeFaq} />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="contact"
          className={`relative ${theme.cta.bg} ${theme.cta.fg} rounded-4xl md:rounded-[3rem] py-20 md:py-28 overflow-hidden`}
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
            {contactChannels.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
                <span className="text-ink font-semibold">
                  {PREFER_CHAT_LABEL}
                </span>
                {contactChannels.map((channel, i) => {
                  const Icon = chatIcons[channel.id];
                  return (
                    <>
                      {i > 0 && (
                        <span className="text-ink font-medium" aria-hidden="true">
                          &middot;
                        </span>
                      )}
                      <a
                        key={channel.id}
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="roll inline-flex items-center gap-2 min-h-[44px] h-11 px-3 py-2 rounded-full border border-ink/20 hover:border-ink transition-colors font-bold text-ink text-base underline underline-offset-4"
                      >
                        {Icon && (
                          <Icon
                            size={18}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                        )}
                        <span className="roll">
                          <span>{channel.label}</span>
                          <span>{channel.label}</span>
                        </span>
                      </a>
                    </>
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


