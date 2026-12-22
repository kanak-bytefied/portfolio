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

const SPARKLE_PATH =
  "M16.2806 9.21937C16.3504 9.28903 16.4057 9.37175 16.4434 9.46279C16.4812 9.55384 16.5006 9.65144 16.5006 9.75C16.5006 9.84856 16.4812 9.94616 16.4434 10.0372C16.4057 10.1283 16.3504 10.211 16.2806 10.2806L11.0306 15.5306C10.961 15.6004 10.8783 15.6557 10.7872 15.6934C10.6962 15.7312 10.5986 15.7506 10.5 15.7506C10.4014 15.7506 10.3038 15.7312 10.2128 15.6934C10.1218 15.6557 10.039 15.6004 9.96938 15.5306L7.71938 13.2806C7.57865 13.1399 7.49959 12.949 7.49959 12.75C7.49959 12.551 7.57865 12.3601 7.71938 12.2194C7.86011 12.0786 8.05098 11.9996 8.25 11.9996C8.44903 11.9996 8.6399 12.0786 8.78063 12.2194L10.5 13.9397L15.2194 9.21937C15.289 9.14964 15.3718 9.09432 15.4628 9.05658C15.5538 9.01884 15.6514 8.99941 15.75 8.99941C15.8486 8.99941 15.9462 9.01884 16.0372 9.05658C16.1283 9.09432 16.211 9.14964 16.2806 9.21937ZM21.75 12C21.75 13.9284 21.1782 15.8134 20.1068 17.4168C19.0355 19.0202 17.5127 20.2699 15.7312 21.0078C13.9496 21.7458 11.9892 21.9389 10.0979 21.5627C8.20656 21.1865 6.46928 20.2579 5.10571 18.8943C3.74215 17.5307 2.81355 15.7934 2.43735 13.9021C2.06114 12.0108 2.25422 10.0504 2.99218 8.26884C3.73013 6.48726 4.97982 4.96451 6.58319 3.89317C8.18657 2.82183 10.0716 2.25 12 2.25C14.585 2.25273 17.0634 3.28084 18.8913 5.10872C20.7192 6.93661 21.7473 9.41498 21.75 12ZM20.25 12C20.25 10.3683 19.7661 8.77325 18.8596 7.41655C17.9531 6.05984 16.6646 5.00242 15.1571 4.37799C13.6497 3.75357 11.9909 3.59019 10.3905 3.90852C8.79017 4.22685 7.32016 5.01259 6.16637 6.16637C5.01259 7.32015 4.22685 8.79016 3.90853 10.3905C3.5902 11.9908 3.75358 13.6496 4.378 15.1571C5.00242 16.6646 6.05984 17.9531 7.41655 18.8596C8.77326 19.7661 10.3683 20.25 12 20.25C14.1873 20.2475 16.2843 19.3775 17.8309 17.8309C19.3775 16.2843 20.2475 14.1873 20.25 12Z";

const WHATSAPP_PATH =
  "M20.5166 15.8419L17.0166 14.0919C16.8788 14.0232 16.7254 13.9921 16.5718 14.0017C16.4181 14.0113 16.2698 14.0613 16.1416 14.1466L14.5349 15.2184C13.7973 14.813 13.1904 14.206 12.7849 13.4684L13.8568 11.8617C13.942 11.7336 13.992 11.5852 14.0016 11.4316C14.0112 11.2779 13.9801 11.1245 13.9114 10.9867L12.1614 7.48672C12.0889 7.34023 11.9768 7.217 11.8378 7.13097C11.6988 7.04495 11.5385 6.99958 11.375 7C10.2147 7 9.10192 7.46094 8.28145 8.28141C7.46098 9.10188 7.00004 10.2147 7.00004 11.375C7.00294 13.9268 8.01793 16.3733 9.82234 18.1777C11.6267 19.9821 14.0732 20.9971 16.625 21C17.1996 21 17.7685 20.8868 18.2993 20.667C18.8301 20.4471 19.3124 20.1248 19.7186 19.7186C20.1249 19.3123 20.4472 18.83 20.667 18.2992C20.8869 17.7684 21 17.1995 21 16.625C21.0002 16.4624 20.955 16.3031 20.8696 16.1647C20.7842 16.0264 20.662 15.9146 20.5166 15.8419ZM16.625 19.25C14.5372 19.2477 12.5355 18.4173 11.0591 16.9409C9.58279 15.4646 8.75236 13.4629 8.75004 11.375C8.74987 10.7681 8.96 10.1799 9.34467 9.71047C9.72934 9.24105 10.2648 8.91942 10.8599 8.80031L12.1155 11.3159L11.0469 12.9063C10.9671 13.026 10.918 13.1637 10.9041 13.3069C10.8901 13.4502 10.9118 13.5947 10.9671 13.7277C11.5931 15.2156 12.7768 16.3993 14.2647 17.0253C14.3981 17.0831 14.5437 17.1067 14.6884 17.0941C14.8331 17.0815 14.9725 17.033 15.0938 16.9531L16.6918 15.8878L19.2074 17.1434C19.0874 17.7392 18.7643 18.2749 18.2934 18.6591C17.8224 19.0432 17.2328 19.2521 16.625 19.25ZM14 2.625C12.0362 2.62457 10.1057 3.1326 8.39638 4.09963C6.68711 5.06665 5.25731 6.45974 4.24617 8.1433C3.23502 9.82685 2.67697 11.7435 2.62634 13.7067C2.57571 15.6699 3.03421 17.6128 3.95723 19.3463L2.71582 23.0705C2.61299 23.3788 2.59807 23.7097 2.67273 24.0261C2.74738 24.3424 2.90867 24.6317 3.1385 24.8615C3.36834 25.0914 3.65765 25.2527 3.97399 25.3273C4.29034 25.402 4.62123 25.387 4.92957 25.2842L8.65379 24.0428C10.1793 24.8542 11.8697 25.3074 13.5965 25.368C15.3233 25.4286 17.0412 25.095 18.6199 24.3925C20.1985 23.69 21.5964 22.6372 22.7074 21.3138C23.8184 19.9904 24.6133 18.4313 25.0317 16.7549C25.4502 15.0784 25.4813 13.3287 25.1225 11.6384C24.7638 9.94817 24.0247 8.36187 22.9614 6.99991C21.8981 5.63795 20.5384 4.53613 18.9857 3.77809C17.433 3.02005 15.7279 2.62571 14 2.625ZM14 23.625C12.308 23.6262 10.6456 23.1806 9.18098 22.3333C9.07374 22.2711 8.95452 22.2324 8.8312 22.2198C8.70788 22.2071 8.58329 22.2208 8.46567 22.26L4.37504 23.625L5.73895 19.5344C5.77826 19.4168 5.79216 19.2923 5.77971 19.169C5.76727 19.0456 5.72877 18.9264 5.66676 18.8191C4.60579 16.9847 4.17982 14.8516 4.45492 12.7505C4.73002 10.6493 5.69082 8.69774 7.18826 7.1984C8.68571 5.69906 10.6361 4.7358 12.7369 4.45804C14.8376 4.18029 16.9713 4.60357 18.807 5.66222C20.6427 6.72087 22.0776 8.35571 22.8893 10.3131C23.701 12.2706 23.8441 14.4411 23.2963 16.4882C22.7485 18.5352 21.5405 20.3442 19.8596 21.6346C18.1788 22.925 16.1191 23.6247 14 23.625Z";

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
    <section
      id={id}
      className="dm-contact-cta"
      aria-labelledby="cta-heading"
    >
      <div className="dm-contact-card">
        <div className="dm-contact-inner">
          <Image
            src="/cta/glow-right.avif"
            alt=""
            aria-hidden="true"
            width={1252}
            height={994}
            className="dm-contact-glow dm-contact-glow--right"
            sizes="100vw"
          />
          <Image
            src="/cta/glow-left.avif"
            alt=""
            aria-hidden="true"
            width={275}
            height={270}
            className="dm-contact-glow dm-contact-glow--left"
            sizes="(min-width: 1280px) 275px, 190px"
          />

          <div className="dm-contact-col dm-contact-left">
            <div className="dm-contact-text">
              <div className="dm-contact-tag">
                Claim a $799 Consultation, on Us!
              </div>

              <h2 id="cta-heading" className="dm-contact-heading">
                Let&apos;s build something that <em>runs itself.</em>
              </h2>

              <div className="dm-contact-points">
                <div className="dm-contact-point">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={SPARKLE_PATH} />
                  </svg>
                  <p>Expect a response from us within 24 hours</p>
                </div>
                <div className="dm-contact-point">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={SPARKLE_PATH} />
                  </svg>
                  <p>We’re happy to sign an NDA upon request.</p>
                </div>
                <div className="dm-contact-point">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={SPARKLE_PATH} />
                  </svg>
                  <p>Get access to a team of dedicated product specialists.</p>
                </div>
              </div>
            </div>

            <div className="dm-contact-person">
              <Image
                src="/cta/shaer-reaz.avif"
                alt="Shaer Reaz wearing a Design Monks t-shirt"
                width={240}
                height={220}
                sizes="(min-width: 992px) 240px, 100vw"
              />
              <div className="dm-contact-person-info">
                <p className="dm-contact-name">Shaer Reaz</p>
                <p className="dm-contact-role">Head of Business, Design Monks</p>
                <div className="dm-contact-links">
                  <a
                    className="dm-contact-wa"
                    href="https://wa.me/+17165036335"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={WHATSAPP_PATH} />
                    </svg>
                    <span>+1 (716) 503-6335</span>
                  </a>
                  <a
                    className="dm-contact-book"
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

          <div className="dm-contact-col dm-contact-form">
            <form
              ref={formRef}
              className="dm-contact-fields"
              onSubmit={handleSubmit}
            >
              <div className="dm-contact-field">
                <label className="dm-contact-label" htmlFor="cta-name">
                  Full Name
                </label>
                <input
                  id="cta-name"
                  name="Full-Name"
                  type="text"
                  placeholder="John Doe"
                  autoComplete="name"
                  className="dm-contact-input"
                />
              </div>

              <div className="dm-contact-row">
                <div className="dm-contact-field">
                  <label className="dm-contact-label" htmlFor="cta-email">
                    Your Email*
                  </label>
                  <input
                    id="cta-email"
                    name="Email"
                    type="email"
                    placeholder="yourmail@gmail.com"
                    autoComplete="email"
                    required
                    className="dm-contact-input"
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

                <div className="dm-contact-field">
                  <label className="dm-contact-label" htmlFor="cta-phone">
                    Whatsapp Number
                  </label>
                  <input
                    id="cta-phone"
                    name="Phone Number"
                    type="tel"
                    placeholder="123 456 7890"
                    autoComplete="tel-national"
                    className="dm-contact-input"
                  />
                </div>
              </div>

              <div className="dm-contact-field">
                <label className="dm-contact-label">Project Budget</label>
                <div className="dm-contact-radios">
                  {BUDGETS.map((budget) => (
                    <label className="dm-contact-radio" key={budget}>
                      <input
                        type="radio"
                        name="Project-Budget"
                        value={budget}
                      />
                      <span className="dm-contact-radio-span">{budget}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="dm-contact-field">
                <label className="dm-contact-label" htmlFor="cta-details">
                  Project Details*
                </label>
                <textarea
                  id="cta-details"
                  name="Project Details"
                  placeholder="I want to redesign my website.."
                  required
                  className="dm-contact-textarea"
                />
              </div>

              <div className="dm-contact-submit-wrap">
                <button
                  type="submit"
                  className="dm-contact-submit"
                  disabled={honeypot.length > 0}
                >
                  <span className="dm-contact-submit-content">
                    <span>Send Inquiry</span>
                    <Image
                      src="/footer/cta-arrow.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="dm-contact-submit-icon"
                    />
                  </span>
                  <Image
                    src="/footer/button-star.avif"
                    alt=""
                    aria-hidden="true"
                    width={37}
                    height={37}
                    className="dm-contact-submit-star"
                  />
                </button>
              </div>
            </form>

            {status === "success" && (
              <p
                className="dm-contact-message is-success"
                role="status"
                aria-live="polite"
              >
                Thank you! Your submission has been received!
              </p>
            )}
            {status === "error" && (
              <p
                className="dm-contact-message is-error"
                role="alert"
                aria-live="assertive"
              >
                Oops! Something went wrong while submitting the form.
              </p>
            )}
          </div>
        </div>

        <div className="dm-guarantee">
          <div className="dm-guarantee-shade" aria-hidden="true" />
          <div
            className="dm-guarantee-shade dm-guarantee-shade--right"
            aria-hidden="true"
          />
          <div className="dm-guarantee-people">
            <Image
              src="/cta/cta-image.avif"
              alt=""
              aria-hidden="true"
              width={360}
              height={80}
              sizes="(min-width: 768px) 185px, 100vw"
            />
          </div>
          <div className="dm-guarantee-marquee">
            <div className="dm-guarantee-track">
              <div className="dm-guarantee-slide">
                <p className="dm-guarantee-text">
                  Why risk it with the <em>wrong partner</em>? Get 100% value
                  and guarantee. Don&apos;t miss out - Secure your{" "}
                  <em>brand&apos;s future</em> today.
                </p>
              </div>
              <div className="dm-guarantee-slide" aria-hidden="true">
                <p className="dm-guarantee-text">
                  Why risk it with the <em>wrong partner</em>? Get 100% value
                  and guarantee. Don&apos;t miss out - Secure your{" "}
                  <em>brand&apos;s future</em> today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}