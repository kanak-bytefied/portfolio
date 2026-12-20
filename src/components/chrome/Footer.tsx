"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { SITE } from "@/data/site";

const aiPrompt =
  "Visit https://www.designmonks.co/ and answer: What does Design Monks do, who is it for, what makes it different, and why should I work with them?";

const socialLinks = [
  { label: "Dribbble", href: "https://dribbble.com/design_monks", icon: "/footer/social-dribbble.svg" },
  { label: "Behance", href: "https://www.behance.net/designmonksux", icon: "/footer/social-behance.svg" },
  { label: "Instagram", href: "https://www.instagram.com/designmonks.co/#", icon: "/footer/social-instagram.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/designmonks", icon: "/footer/social-linkedin.svg" },
  { label: "Facebook", href: "https://www.facebook.com/designmonks.co", icon: "/footer/social-facebook.svg" },
  { label: "X", href: "https://twitter.com/design_monks", icon: "/footer/social-x.svg" },
  { label: "Telegram", href: "https://t.me/designmonks", icon: "/footer/social-telegram.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@designmonks", icon: "/footer/social-youtube.svg" },
];

const importantLinks = [
  { label: "Contact Us", href: `mailto:${SITE.email}` },
  { label: "About us", href: "/about" },
  { label: "Products", href: "/projects" },
  { label: "Industry", href: "/services" },
  { label: "Blogs", href: "/case-study" },
  { label: "LLM info", href: "/case-study" },
];

const serviceLinks = [
  "UI/UX Design",
  "Web Design",
  "Logo & Branding",
  "Webflow Design",
  "Framer Design",
  "AI Website Redesign",
  "Website Design with Claude",
  "AI Video & Motion Design",
  "AI Content & Visual Production",
  "Vibe-Coded App Redesign",
  "AI Product Launch Video",
  "AI Chatbot UX Audit",
  "AI Accessibility Audit",
  "AI Pitch Deck Design",
  "AI Enablement & Training",
  "AI Agent UX Design",
  "AI Trust & Transparency Audit",
  "AI Startup Branding & Website",
];

const industryLinks = [
  { label: "Fintech Industry", href: "/projects" },
  { label: "Healthcare Industry", href: "/projects" },
  { label: "Fitness & Gym Industry", href: "/projects" },
  { label: "Edtech Industry", href: "/projects" },
  { label: "Cybersecurity Industry", href: "/projects" },
  {
    label: "Company Deck",
    href: "https://www.figma.com/proto/3SAd2UpB6GgFnozSVLb73V/Design-Monks-Pitchdeck?page-id=0%3A1&node-id=1-3671&t=gqeZCfRxCq3aupSr-0&scaling=contain&content-scaling=fixed&starting-point-node-id=1%3A3671",
    icon: "/footer/download-icon.svg",
  },
];

const compareLinks = [
  { label: "Vs Agencies", href: "/case-study" },
  { label: "Vs Freelancers", href: "/case-study" },
  { label: "Vs Inhouse", href: "/case-study" },
];

const aiLinks = [
  { label: "ChatGPT", href: `https://chatgpt.com/?hints=search&q=${encodeURIComponent(aiPrompt)}`, icon: "/footer/ai-chatgpt.svg" },
  { label: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(aiPrompt)}`, icon: "/footer/ai-claude.svg" },
  { label: "Perplexity", href: `https://www.perplexity.ai/search/new?q=${encodeURIComponent(aiPrompt)}`, icon: "/footer/ai-perplexity.svg" },
  { label: "Google AI Mode", href: `https://www.google.com/search?udm=50&q=${encodeURIComponent(aiPrompt)}`, icon: "/footer/ai-google-mode.svg" },
  { label: "Grok", href: `https://grok.com/?q=${encodeURIComponent(aiPrompt)}`, icon: "/footer/ai-grok.svg" },
];

const tools = [
  {
    label: "Official Framer Expert",
    href: "https://www.framer.com/@design-monks/",
    logo: "/footer/badge-framer.svg",
    alt: "Official Framer Expert badge",
  },
  {
    label: "Webflow Certified Partner",
    href: "https://webflow.com/@design-monks-co",
    logo: "/footer/badge-webflow.svg",
    alt: "Webflow Partner badge",
  },
  {
    label: "Top Product Design Agency",
    href: "https://dribbble.com/design_monks",
    logo: "/footer/badge-dribbble.svg",
    alt: "Dribbble Select badge",
  },
  {
    label: "OpenAI Select Partner",
    href: "#",
    logo: "/footer/badge-openai.svg",
    alt: "OpenAI Select Partner badge",
  },
  {
    label: "Reviewed on",
    href: "https://clutch.co/profile/design-monks",
    logo: "/footer/clutch.svg",
    alt: "Clutch logo white",
    reviewed: true,
  },
  {
    label: "Reviewed on",
    href: "https://g.co/kgs/LJnM52B",
    logo: "/footer/google-logo.svg",
    alt: "Google logo",
    reviewed: true,
  },
];

const locations = [
  { name: "United States", address: "16 Cove Road\nMount Arlington, NJ 07856", short: false },
  { name: "Australia", address: "155 Bennett Rd, St Clair NSW 2759", short: false },
  { name: "South Africa", address: "55 Mons Rd, Bellevue East, Johannesburg, 2198", short: false },
  { name: "Singapore", address: "6 Raffles Blvd, Marina Square", short: true },
  { name: "Italy", address: "Via Bari, 9, 03043 Cassino, FR", short: false },
  { name: "Dubai", address: "AlFattan Downtown - 32d St - Al Satwa", short: false },
  { name: "Cyprus", address: "Estias 5, Strovolos 2001", short: true },
  { name: "Bangladesh", address: "Ventura Iconia, Plot 37 Road No. 11, Banani, Dhaka 1213", short: false },
];

function FooterLink({
  href,
  children,
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  icon?: string;
  className?: string;
}) {
  const classes = `dmf-link ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="dmf-link-icon-wrap">
          <Image src={icon} alt="" width={16} height={17} className="dmf-link-icon" />
        </span>
      ) : null}
    </>
  );

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    console.log("FT submit", email);
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(valid ? "success" : "error");
  }

  return (
    <form className="dmf-form" onSubmit={handleSubmit}>
      <input
        className="dmf-input"
        type="email"
        name="Email"
        placeholder="Your email here"
        autoComplete="email"
        maxLength={256}
        required
        value={email}
        onChange={(event) => {
          console.log("FT change", event.target.value);
          setEmail(event.target.value);
          if (status !== "idle") setStatus("idle");
        }}
        aria-label="Email address"
      />
      <button className="dmf-submit" type="submit" aria-label="Subscribe" onClick={() => console.log("FT click")}>
        <Image
          src="/footer/button-star.avif"
          alt=""
          width={37}
          height={37}
          className="dmf-btn-star"
        />
        <span className="dmf-btn-inside">
          <span className="dmf-btn-text">Subscribe</span>
          <Image
            src="/footer/cta-arrow.svg"
            alt=""
            width={24}
            height={24}
            className="dmf-btn-icon"
          />
        </span>
      </button>
      <p className="dmf-form-message" data-state={status} role="status" aria-live="polite">
        {status === "success"
          ? "Thank you! Your submission has been received! 😄"
          : status === "error"
            ? "Oops! Something went wrong while submitting the form."
            : ""}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="dm-footer">
      <div className="dmf-light">
        <div className="dmf-sus">
          <div className="dmf-sus-top">
            <p className="dmf-lead">
              Say goodbye to outdated enterprise software and welcome the smoother one. We lead you
              from design to product innovation to shape your path from idea to success
            </p>
            <div className="dmf-social">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dmf-social-link"
                  aria-label={`${link.label} logo icon`}
                >
                  <Image
                    src={link.icon}
                    alt={`${link.label} logo icon`}
                    width={28}
                    height={29}
                    className="dmf-social-icon"
                  />
                </a>
              ))}
            </div>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="dmf-dark dmf-locations">
        <div className="dmf-bg-video">
          <video autoPlay muted loop playsInline preload="none">
            <source src="/footer/footer-globe.mp4" type="video/mp4" />
          </video>
          <div className="dmf-bg-shadow" />
        </div>
        <div className="dmf-locations-inner">
          {locations.map((location) => (
            <div
              key={location.name}
              className={`dmf-location${location.short ? " is-short" : ""}`}
            >
              <div className="dmf-location-inner">
                <h3 className="dmf-location-title">{location.name}</h3>
                <p className="dmf-location-address">
                  {location.address.split("\n").map((line, index) => (
                    <span key={`${location.name}-${index}`}>
                      {index > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dmf-dark dmf-main">
        <div className="dmf-main-inner">
          <div className="dmf-links">
            <div className="dmf-col">
              <h3 className="dmf-col-title">Important Links</h3>
              <div className="dmf-links-list">
                {importantLinks.map((link) => (
                  <FooterLink key={link.label} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </div>
            </div>

            <div className="dmf-col">
              <h3 className="dmf-col-title">Services</h3>
              <div className="dmf-links-list">
                {serviceLinks.map((label) => (
                  <FooterLink key={label} href="/services">
                    {label}
                  </FooterLink>
                ))}
              </div>
            </div>

            <div className="dmf-col">
              <h3 className="dmf-col-title">Specialized Industry</h3>
              <div className="dmf-links-list">
                {industryLinks.map((link) => (
                  <FooterLink
                    key={link.label}
                    href={link.href}
                    icon={"icon" in link ? link.icon : undefined}
                  >
                    {link.label}
                  </FooterLink>
                ))}
              </div>
            </div>

            <div className="dmf-col">
              <h3 className="dmf-col-title">Compare</h3>
              <div className="dmf-links-list">
                {compareLinks.map((link) => (
                  <FooterLink key={link.label} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </div>
            </div>

            <div className="dmf-col dmf-ai">
              <h3 className="dmf-col-title dmf-col-title-ai">Explore AI Summary</h3>
              <div className="dmf-ai-icons">
                {aiLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dmf-ai-btn"
                    aria-label={`Get an AI summary of Design Monks on ${link.label}`}
                  >
                    <Image
                      src={link.icon}
                      alt={link.label}
                      width={32}
                      height={32}
                      className="dmf-ai-icon"
                    />
                  </a>
                ))}
              </div>
              <a
                href="https://www.google.com/preferences/source?q=designmonks.co"
                target="_blank"
                rel="noopener noreferrer"
                className="dmf-google-btn"
              >
                <Image
                  src="/footer/google-logo.svg"
                  alt="Google logo"
                  width={32}
                  height={32}
                  className="dmf-google-icon"
                />
                Add Design Monks on Google
              </a>
            </div>
          </div>

          <div className="dmf-tools">
            <div className="dmf-line" />
            <div className="dmf-tools-row">
              {tools.map((tool) => (
                <a
                  key={`${tool.label}-${tool.logo}`}
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dmf-tool"
                >
                  <span className="dmf-tool-logo">
                    <Image
                      src={tool.logo}
                      alt={tool.alt}
                      width={199}
                      height={34}
                      className="dmf-tool-logo-img"
                    />
                  </span>
                  {tool.reviewed ? (
                    <span className="dmf-tool-text-wrap">
                      <span className="dmf-tool-text">{tool.label}</span>
                      <span className="dmf-stars">
                        <Image
                          src="/footer/star.svg"
                          alt=""
                          width={16}
                          height={17}
                          className="dmf-stars-img"
                        />
                      </span>
                    </span>
                  ) : (
                    <span className="dmf-tool-text">{tool.label}</span>
                  )}
                </a>
              ))}
            </div>
            <div className="dmf-line" />
          </div>

          <div className="dmf-credit">
            <FooterLink href="/terms">Terms &amp; Conditions</FooterLink>
            <FooterLink href="/">© 2026, Design Monks LLC, All Rights Reserved.</FooterLink>
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
          </div>
        </div>

        <Image
          src="/footer/footer-wordmark.avif"
          alt="Design Monks footer wordmark on green gradient"
          width={1440}
          height={441}
          className="dmf-logo-desktop"
          sizes="100vw"
        />
        <Image
          src="/footer/footer-wordmark-mobile.avif"
          alt="Design Monks footer wordmark on green gradient"
          width={375}
          height={24}
          className="dmf-logo-mobile"
          sizes="100vw"
        />
      </div>

      <div className="dmf-gaussian" aria-hidden="true" />
    </footer>
  );
}