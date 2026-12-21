"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { INDUSTRY_SECTION, INDUSTRY_CARDS } from "@/data/home";

/**
 * DesignMonks "Industry Wins" section, replicated 1:1 from
 * reference/www.designmonks.co/index.htm (scoped under `.isv` in globals.css).
 */
export default function IndustrySection() {
  const cardsWrapRef = useRef<HTMLDivElement>(null);

  /**
   * The stacked cards unstick at the bottom of the cards wrapper by aligning
   * their bottoms. Because card 3 is one title line taller than the last card,
   * its top edge would poke out above the front card during that release.
   * Keep each taller card's visible box aligned with the front (last) card:
   * shift it down by the excess height and clip the same amount at the bottom
   * so it stays hidden behind the front card while the stack scrolls away.
   * Only active in the desktop sticky layout (>991px); no-op on mobile/tablet.
   */
  useEffect(() => {
    const wrap = cardsWrapRef.current;
    if (!wrap) return;

    const cards = Array.from(wrap.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement &&
        child.classList.contains("cs_card-block"),
    );
    if (cards.length < 2) return;

    const last = cards[cards.length - 1];
    const media = window.matchMedia("(min-width: 992px)");

    type Metric = {
      el: HTMLElement;
      height: number;
      stickyTop: number;
      sticky: boolean;
      lastDy: number;
    };
    let metrics: Metric[] = [];
    let lastHeight = 0;

    const resetCard = (el: HTMLElement) => {
      if (el.style.transform) el.style.transform = "";
      if (el.style.clipPath) el.style.clipPath = "";
    };

    const measure = () => {
      // getBoundingClientRect (not offsetHeight) keeps sub-pixel heights so
      // the shifted card lines up exactly with the front card.
      lastHeight = last.getBoundingClientRect().height;
      metrics = cards.slice(0, -1).map((el) => {
        const cs = window.getComputedStyle(el);
        return {
          el,
          height: el.getBoundingClientRect().height,
          stickyTop: parseFloat(cs.top) || 0,
          sticky: cs.position === "sticky",
          lastDy: 0,
        };
      });
    };

    const update = () => {
      if (!media.matches) {
        metrics.forEach((m) => {
          resetCard(m.el);
          m.lastDy = 0;
        });
        return;
      }

      const wrapBottom = wrap.getBoundingClientRect().bottom;
      const lastTop = wrapBottom - lastHeight;

      for (const m of metrics) {
        if (!m.sticky || m.height <= lastHeight) {
          resetCard(m.el);
          m.lastDy = 0;
          continue;
        }

        // Sticky top as laid out by CSS, and the top it would need so its
        // visible box stays within the front card's vertical bounds.
        const baseTop = Math.min(m.stickyTop, wrapBottom - m.height);
        const desiredTop = Math.min(m.stickyTop, lastTop);
        const dy = desiredTop - baseTop;

        if (dy > 0.05) {
          if (Math.abs(dy - m.lastDy) > 0.01) {
            m.el.style.transform = `translate3d(0, ${dy.toFixed(3)}px, 0)`;
            m.el.style.clipPath = `inset(0 0 ${dy.toFixed(3)}px 0 round 16px)`;
            m.lastDy = dy;
          }
        } else if (m.lastDy !== 0 || m.el.style.transform) {
          resetCard(m.el);
          m.lastDy = 0;
        }
      }
    };

    let raf = 0;
    const loop = () => {
      update();
      raf = window.requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf) raf = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    measure();
    update();

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          measure();
          update();
          start();
        } else {
          stop();
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(wrap);

    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener("resize", onResize);
    media.addEventListener("change", onResize);
    document.fonts?.ready.then(onResize).catch(() => {});

    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(wrap);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      media.removeEventListener("change", onResize);
      cards.forEach(resetCard);
    };
  }, []);
  return (
    <section
      id="industry"
      aria-labelledby="industry-h"
      className="isv both-side-curve_section global-paddings background theme-light"
    >
      <div className="container-main">
        <div className="section_industry-content-wrapper spacer-56">
          <div className="spacer-16">
            <div className="section_tag-wapper">
              <div className="body-r section_tag-title">
                {INDUSTRY_SECTION.eyebrow}
              </div>
            </div>
            <h2 id="industry-h" className="text-color-main">
              Proven Success in
              <br />
              {"\u200d"}
              <em>Every Industry</em>
            </h2>
          </div>

          <div ref={cardsWrapRef} className="section_industry-cs-wrapper">
            {INDUSTRY_CARDS.map((card) => (
              <a
                key={card.href}
                href={card.href}
                className={`cs_card-block ${card.variant} w-inline-block`}
              >
                <div className="cs_card-text-block">
                  <div className="cs-card-content-block">
                    <h3 className="heading-h6 text-color-main">
                      <em>{card.industry}</em>
                    </h3>
                    <h4 className="cs_card-title-block text-color-main">
                      {card.title}
                    </h4>
                    <p className="text-color-secondary">{card.description}</p>
                  </div>

                  <div className="cs_statistic-block">
                    {card.stats.map((stat) => (
                      <div key={stat.label} className="cs-st-revnue-wrap">
                        <p className="body-l text-color-secondary">
                          {stat.label}
                        </p>
                        <div className="heading-h5 text-color-main">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cs-author-content-wrap">
                    <div className="cs_author-block">
                      <img
                        src={card.avatarSrc}
                        loading="lazy"
                        width={48}
                        height={48}
                        alt={card.avatarAlt}
                        className="cs-author-profile cs-author-profile-block"
                      />
                      <div className="cs-author-text-block">
                        <div className="body-r text-color-main">
                          <strong>{card.authorName}</strong>
                        </div>
                        <div className="body-r text-color-secondary">
                          {card.authorRole}
                        </div>
                      </div>
                    </div>
                    <img
                      src="/industry/arrow-purple.svg"
                      loading="lazy"
                      width={20}
                      height={20}
                      alt="Purple merging arrow CTA icon"
                      className="view-project-arrow"
                    />
                  </div>
                </div>

                <img
                  className="cs_card-image cs_card-image-block"
                  src={card.imageSrc}
                  width={582}
                  height={389}
                  alt={card.imageAlt}
                  sizes="(max-width: 479px) 100vw, (max-width: 767px) 86vw, (max-width: 991px) 87vw, (max-width: 1279px) 38vw, (max-width: 1439px) 39vw, 566px"
                  srcSet={card.imageSrcSet}
                  loading="lazy"
                />

                <div className="cs-author-content-wrap is-mobile">
                  <div className="cs_author-block">
                    {card.variant === "is-yellow" ? (
                      <img
                        src={card.avatarSrc}
                        loading="lazy"
                        alt={card.avatarAlt}
                        className="cs-author-profile cs-author-profile-block"
                      />
                    ) : (
                      <div className="cs-author-profile-block">
                        <img
                          src={card.avatarSrc}
                          loading="lazy"
                          alt={card.avatarAlt}
                          className="cs-author-profile"
                        />
                      </div>
                    )}
                    <div className="cs-author-text-block">
                      <div className="body-r text-color-main">
                        <strong>{card.authorName}</strong>
                      </div>
                      <div className="body-r text-color-secondary">
                        {card.authorRole}
                      </div>
                    </div>
                  </div>
                  <img
                    src="/industry/arrow-grey.svg"
                    loading="lazy"
                    alt="Dark grey arrow pointing right for CTA"
                    className="view-project-arrow"
                  />
                </div>
              </a>
            ))}
          </div>

          <div className="aline-center">
            <Link
              data-trigger="navbar-gradient"
              href={INDUSTRY_SECTION.ctaHref}
              className="contact-button-wapper-main w-inline-block"
            >
              <div className="ae-element_item-glow-wrapper pointer-events-off">
                <div className="ae-element_item-glow" />
              </div>
              <div className="ae-element_item-background pointer-events-off" />
              <div className="ae-element_item-content z-index-2">
                <div className="button-primary-inside">
                  <div className="button-primary-text">
                    {INDUSTRY_SECTION.ctaLabel}
                  </div>
                  <img
                    loading="lazy"
                    src="/industry/arrow-white.svg"
                    alt="White CTA arrow icon"
                    className="button-primary-icon"
                  />
                </div>
              </div>
              <img
                width={37}
                height={37}
                alt="Decorative faint glass star shape"
                src="/industry/star.avif"
                loading="lazy"
                className="image"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
