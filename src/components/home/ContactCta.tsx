"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";

const BUDGETS = [
  "Less than $5K",
  "$5K - $10K",
  "$10K - $20K",
  "$20K - $50K",
  "More than $50K",
];

export default function ContactCta({ id = "contact" }: { id?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (honeypot) {
      setStatus("error");
      return;
    }

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("success");
    form.reset();
    setHoneypot("");
  }

  return (
    <section id={id} className="cta-section">
      <div className="theme-dark">
        <div className="global-paddings is-main-cta">
          <div className="container-main">
            <div className="cta-contact-wrap">
              <div className="contact-cta-masking">
                <div className="contact-cta-content-block">
                  <div className="spacer-40">
                    <div className="cta-text-block">
                      <div className="section_tag-wapper">
                        <div className="section_tag-title">
                          Claim a $799 Consultation, on Us!
                        </div>
                      </div>

                      <h2 className="cta-heading">
                        Enhance Your Brand Potential <em>At No Cost!</em>
                      </h2>

                      <div className="cta-lists">
                        <div className="product-service-list">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
                          </svg>
                          <p>Expect a response from us within 24 hours</p>
                        </div>
                        <div className="product-service-list">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
                          </svg>
                          <p>We’re happy to sign an NDA upon request.</p>
                        </div>
                        <div className="product-service-list">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
                          </svg>
                          <p>Get access to a team of dedicated product specialists.</p>
                        </div>
                      </div>
                    </div>

                    <div className="info-wapper">
                    <Image
                      src="/cta/shaer-reaz.avif"
                      alt="Shaer Reaz wearing a Design Monks t-shirt"
                      width={240}
                      height={220}
                      className="info-img"
                      sizes="(min-width: 768px) 240px, 100vw"
                    />
                    <div className="info-content">
                      <p className="info-name">Shaer Reaz</p>
                      <p className="info-role">Head of Business, Design Monks</p>
                      <div className="contact-info">
                        <a
                          className="whatsapp-app"
                          href="https://wa.me/17165036335"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.375-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                          <span>+1 (716) 503-6335</span>
                        </a>
                        <a
                          className="book-call"
                          href="https://tidycal.com/designmonks/lets-discuss"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Book a Call Directly
                        </a>
                      </div>
                      </div>
                    </div>
                  </div>
                  </div>

                  <div className="contact-form-wrap">
                  <form
                    ref={formRef}
                    className="contact-form-block"
                    onSubmit={handleSubmit}
                  >
                    <div className="field-wrapper">
                      <div className="field-block">
                        <label className="form-field-label" htmlFor="cta-name">
                          Full Name
                        </label>
                        <input
                          id="cta-name"
                          name="Full-Name"
                          type="text"
                          placeholder="John Doe"
                          className="form-field"
                        />
                      </div>

                      <div className="contact-grid">
                        <div className="field-block">
                          <label className="form-field-label" htmlFor="cta-email">
                            Your Email*
                          </label>
                          <input
                            id="cta-email"
                            name="Email"
                            type="email"
                            placeholder="yourmail@gmail.com"
                            required
                            className="form-field"
                          />
                          <input
                            name="Work-Email"
                            type="email"
                            value={honeypot}
                            onChange={(event) => setHoneypot(event.target.value)}
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                            placeholder="yourmail@gmail.com"
                            className="sr-only"
                          />
                        </div>

                        <div className="contact-phone-code">
                          <div className="field-block">
                            <label
                              className="form-field-label"
                              htmlFor="cta-phone"
                            >
                              Whatsapp Number
                            </label>
                            <input
                              id="cta-phone"
                              name="Phone Number"
                              type="tel"
                              placeholder="123 456 7890"
                              className="form-field"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="field-block">
                        <label className="form-field-label">Project Budget</label>
                        <div className="project-type-radios-wrap is-radio">
                          {BUDGETS.map((budget) => (
                            <label className="radio-item" key={budget}>
                              <input
                                type="radio"
                                name="Project Budget"
                                value={budget}
                                className="radio-btn sr-only"
                              />
                              <span className="radio-fill-label">{budget}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="field-block">
                        <label
                          className="form-field-label"
                          htmlFor="cta-details"
                        >
                          Project Details*
                        </label>
                        <textarea
                          id="cta-details"
                          name="Project Details"
                          required
                          className="contact-text-area-field"
                        />
                      </div>

                      <div className="contact-button-wapper">
                        <button
                          type="submit"
                          className="submit-button"
                          disabled={honeypot.length > 0}
                        >
                          <span className="button-primary-text">Send Inquiry</span>
                          <span className="button-primary-icon">
                            <Image
                              src="/footer/cta-arrow.svg"
                              alt=""
                              width={24}
                              height={24}
                            />
                          </span>
                          <Image
                            src="/footer/button-star.avif"
                            alt=""
                            width={37}
                            height={37}
                            className="cta-star"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </form>

                  {status === "success" && (
                    <div
                      className="cta-form-message is-success"
                      role="status"
                      aria-live="polite"
                    >
                      Thank you! Your submission has been received!
                    </div>
                  )}
                  {status === "error" && (
                    <div
                      className="cta-form-message is-error"
                      role="alert"
                      aria-live="assertive"
                    >
                      Oops! Something went wrong while submitting the form.
                    </div>
                  )}
                </div>

                <Image
                  src="/cta/glow-right.avif"
                  alt=""
                  aria-hidden="true"
                  width={1252}
                  height={994}
                  className="cta-glow cta-glow-right"
                  sizes="100vw"
                />
                <Image
                  src="/cta/glow-left.avif"
                  alt=""
                  aria-hidden="true"
                  width={275}
                  height={270}
                  className="cta-glow cta-glow-left"
                  sizes="(min-width: 1280px) 275px, 190px"
                />
              </div>
            </div>

            <div className="guranted-c-block">
              <div className="g-right-shade is-contant-cta" aria-hidden="true" />
              <div
                className="g-right-shade is-right is-contact-cta"
                aria-hidden="true"
              />
              <div className="guranted-text-block g-animate">
                <p className="guranted-text-of">
                  Why risk it with the <em>wrong partner</em>? Get 100% value
                  and guarantee. Don’t miss out - Secure your{" "}
                  <em>brand’s future</em> today.
                </p>
                <p className="guranted-text-of" aria-hidden="true">
                  Why risk it with the <em>wrong partner</em>? Get 100% value
                  and guarantee. Don’t miss out - Secure your{" "}
                  <em>brand’s future</em> today.
                </p>
              </div>
              <div className="cta-orgonizer-image-block is-absulute" aria-hidden="true">
                <Image
                  src="/cta/cta-image.avif"
                  alt=""
                  width={360}
                  height={80}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}