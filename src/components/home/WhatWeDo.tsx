"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/**
 * DesignMonks "What We Do" section, replicated 1:1 from
 * reference/www.designmonks.co/index.htm (scoped under `.wwd` in globals.css).
 *
 * The reference stacks the four service cards inside the sticky left column
 * and drives their vertical positions from the section's scroll progress
 * (Webflow interaction `a-56`, event `e-271`). The keyframes below mirror that
 * interaction exactly.
 */

const CARD_KEYFRAMES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [
    [16, 0],
    [25, -100],
  ],
  [
    [16, 0],
    [25, -100],
    [39, -100],
    [45, -250],
  ],
  [
    [39, 0],
    [45, -100],
    [65, -100],
    [72, -250],
  ],
  [
    [65, 0],
    [72, -100],
  ],
];

function interpolateCardY(
  frames: ReadonlyArray<readonly [number, number]>,
  progress: number,
) {
  const first = frames[0];
  const last = frames[frames.length - 1];
  if (progress <= first[0]) return first[1];
  if (progress >= last[0]) return last[1];
  for (let i = 0; i < frames.length - 1; i++) {
    const [k0, v0] = frames[i];
    const [k1, v1] = frames[i + 1];
    if (progress >= k0 && progress <= k1) {
      if (k1 === k0) return v1;
      const t = (progress - k0) / (k1 - k0);
      return v0 + (v1 - v0) * t;
    }
  }
  return last[1];
}

const services = [
  {
    title: (
      <>
        UI/UX <span className="service-left-title-pd">Design</span>
      </>
    ),
    text: "UI/UX Design, App Design, Website Design, Dashboard Design, Wireframing & Prototyping, Interaction Design, and Product Design.",
  },
  {
    title: "Web Development",
    text: "Frontend Development, Backend Development, Full Stack Solutions, Mobile App Development, Custom Web Applications, API Integration.",
  },
  {
    title: "Logo & Branding",
    text: "Logo Design, Full Branding, Business Branding, 3d logo, Custom Logo, Visual Identity, Brand Strategy, Social Media Branding, and Brand Guidelines.",
  },
  {
    title: "Webflow & Framer",
    text: "Custom Webflow Websites, Webflow Plugin, Framer Prototypes, Framer Material, Framer App, CMS Integration, Rapid Development.",
  },
];

const CARD_CLASSES = ["is-one", "is-two", "is-three", "is-four"];

const rows = [
  [
    {
      src: "/what-we-do/monksmeet.avif",
      alt: "MonksMeet scheduling website on laptop project card: Help organize your meeting schedule",
    },
    {
      src: "/what-we-do/fintech.avif",
      alt: "Fintech card app on phone held in hand project card",
    },
  ],
  [
    {
      src: "/what-we-do/analytics.avif",
      alt: "Analytics dashboard overview on tablet held in hand project card",
    },
    {
      src: "/what-we-do/klub.avif",
      alt: "Klub restaurant deals website on tablet project card",
    },
  ],
  [
    {
      src: "/what-we-do/startio-brand.avif",
      alt: "Startio brand identity project card with VR headset visual",
    },
    {
      src: "/what-we-do/startio-icon.avif",
      alt: "Startio app icon on iPhone home screen project card",
    },
  ],
  [
    {
      src: "/what-we-do/design-experiences.avif",
      alt: "Design for Experiences 2025 project card with designer at monitor",
    },
    {
      src: "/what-we-do/agency-website.avif",
      alt: "Agency website on tablet: Transforming ideas into digital success stories",
    },
  ],
];

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter(
      (card): card is HTMLDivElement => card !== null,
    );
    if (!section || cards.length !== CARD_KEYFRAMES.length) return;

    /**
     * Mirrors Webflow's SCROLLING_IN_VIEW progress for event e-271:
     * startsEntering = false, startsExiting = false, start/end offsets = 0.
     */
    const getScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const height = rect.height;
      if (height <= 0) return 0;
      const viewportHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const visibleBottom = rect.top + Math.min(height, viewportHeight);
      const range = Math.min(
        viewportHeight + (rect.top + height - visibleBottom),
        scrollHeight,
      );
      if (range <= 0) return 0;
      const progress =
        Math.min(Math.max(0, viewportHeight - visibleBottom), range) / range;
      return Math.min(Math.max(progress, 0), 1);
    };

    let rafId = 0;
    let current = 0;
    let started = false;
    let lastTime = 0;

    const tick = (now: number) => {
      const target = getScrollProgress();
      if (!started) {
        current = target;
        started = true;
        lastTime = now;
      } else {
        const dt = Math.min(Math.max(now - lastTime, 0), 100);
        lastTime = now;
        // Webflow smoothing: 16 -> 84% approach per 60fps frame.
        const factor = 1 - Math.pow(0.16, dt / (1000 / 60));
        current += (target - current) * factor;
        if (Math.abs(target - current) < 0.0001) current = target;
      }

      const progress = current * 100;
      cards.forEach((card, index) => {
        const y = interpolateCardY(CARD_KEYFRAMES[index], progress);
        card.style.transform = `translateY(${y}%)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="wwd both-side-curve_section global-paddings background theme-dark"
    >
      <div className="container-main spacer-56 section-services-content">
        <div className="spacer-16">
          <div className="section_tag-wapper">
            <div className="body-r section_tag-title">What We Do</div>
          </div>
          <h2 className="text-color-main">
            We Design <em>Brands</em> That <em>Speak</em> to Audiences
          </h2>
        </div>

        <div className="service-c-flex">
          <div className="services-content-left">
            <div className="services-card-left-c-wrap">
              {services.map((service, index) => (
                <div
                  key={CARD_CLASSES[index]}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`services-cl-content ${CARD_CLASSES[index]}`}
                >
                  <h3 className="services-c-title-block text-color-main">
                    {service.title}
                  </h3>
                  <div className="services-c-middle-line" />
                  <p className="text-color-secondary services-c-text-block">
                    {service.text}
                  </p>
                  <Link href="/services" className="text-button w-inline-block">
                    <div>See More</div>
                    <img
                      loading="lazy"
                      src="/what-we-do/arrow-purple.svg"
                      alt="Purple merging arrow CTA icon"
                      className="services-c-link-arrow"
                      width={20}
                      height={20}
                    />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="services-content-right">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="services-right-image-block">
                {row.map((image, imageIndex) => (
                  <div
                    key={image.src}
                    className={`services-img-box${
                      imageIndex === 1 ? " is-two" : ""
                    }`}
                  >
                    <img
                      width={396}
                      height={556}
                      alt={image.alt}
                      src={image.src}
                      loading={rowIndex === 0 ? "eager" : "lazy"}
                      className="services-r-image"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="aline-center">
          <a
            data-trigger="navbar-gradient"
            href="#contact"
            className="contact-button-wapper-main w-inline-block"
          >
            <div className="ae-element_item-glow-wrapper pointer-events-off">
              <div className="ae-element_item-glow" />
            </div>
            <div className="ae-element_item-background pointer-events-off" />
            <div className="ae-element_item-content z-index-2">
              <div className="button-primary-inside">
                <div className="button-primary-text">Book a Call</div>
                <img
                  loading="lazy"
                  src="/what-we-do/arrow-white.svg"
                  alt="White CTA arrow icon"
                  className="button-primary-icon"
                />
              </div>
            </div>
            <img
              width={37}
              height={37}
              alt="Decorative faint glass star shape"
              src="/what-we-do/star.avif"
              loading="lazy"
              className="image"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
