"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import { HERO_STATUS } from "@/data/home";
import { SITE } from "@/data/site";

const BUDGETS = [
  "Less than $5K",
  "$5K - $10K",
  "$10K - $20K",
  "$20K - $50K",
  "More than $50K",
];

const CTA_POINTS = [
  "A clear scope and a fixed price before we start.",
  "A working demo link every week, so you see progress early.",
  "30 days of free fixes after launch, plus handover docs.",
];

const MARQUEE_ITEMS = [
  "Direct with the developer",
  "Fixed scope & fixed price",
  "Weekly demo links",
  "30 days of free fixes",
  "Reply within one working day",
];

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.375-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

export default function ContactCta({ id = "contact" }: { id?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");
  const whatsappHref = `https://wa.me/${SITE.phoneHref.replace(/[^\d]/g, "")}`;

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
      className="ctasec tex py-16 md:py-28"
      aria-labelledby="cta-h"
    >
      <div className="wrap">
        <div className="ctasec-shell relative overflow-hidden rounded-[28px] border border-white/10 md:rounded-[40px]">
          <div className="relative grid gap-10 p-6 md:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:p-14">
            {/* Left: pitch + who you'll work with */}
            <div className="flex min-w-0 flex-col">
              <div>
                <span className="ctasec-tag">
                  <span className="ctasec-dot" aria-hidden="true" />
                  {HERO_STATUS}
                </span>
              </div>

              <h2
                id="cta-h"
                className="h-display ctasec-heading mt-5 text-white"
              >
                Let&apos;s build something that{" "}
                <span className="text-accent">runs itself.</span>
              </h2>

              <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-body md:text-[18px]">
                Tell me what slows your team down. I&apos;ll reply with a clear
                plan and a fixed price, usually within one working day.
              </p>

              <ul className="mt-6 grid gap-3">
                {CTA_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-white md:text-base"
                  >
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30"
                      aria-hidden="true"
                    >
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-white/10 bg-ink/70 p-5 sm:flex-row sm:items-center">
                <div className="relative shrink-0">
                  <div
                    className="absolute inset-0 translate-x-2 translate-y-2 rounded-[22px] bg-accent"
                    aria-hidden="true"
                  />
                  <div className="relative h-[136px] w-[136px] overflow-hidden rounded-[22px] bg-linear-to-br from-accent-soft to-accent ring-1 ring-white/20 sm:h-[150px] sm:w-[150px]">
                    <Image
                      src="/images/suman.webp"
                      alt="Suman Patwary, full stack and AI automation developer"
                      width={1024}
                      height={1024}
                      sizes="(min-width: 640px) 150px, 136px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-display text-[22px] font-bold tracking-tight text-white">
                    Suman Patwary
                  </p>
                  <p className="mt-1 text-[15px] leading-snug text-body">
                    Full stack &amp; AI automation developer
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-accent"
                    >
                      <span
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[.06] text-accent ring-1 ring-white/10"
                        aria-hidden="true"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </svg>
                      </span>
                      {SITE.email}
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-accent"
                    >
                      <span
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[.06] text-accent ring-1 ring-white/10"
                        aria-hidden="true"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d={WHATSAPP_PATH} />
                        </svg>
                      </span>
                      <span className="sr-only">WhatsApp: </span>
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: project brief form */}
            <form
              ref={formRef}
              className="ctasec-form flex min-w-0 flex-col rounded-3xl border border-white/10 bg-ink/70 p-5 md:p-8"
              onSubmit={handleSubmit}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[22px] font-bold tracking-tight text-white md:text-[24px]">
                  Tell me about your project
                </h3>
                <span className="shrink-0 text-[12px] text-body">
                  * required
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-body">
                A few lines are enough. I&apos;ll come back with next steps and
                a clear price.
              </p>

              <div className="mt-6 grid gap-5">
                <div>
                  <label
                    className="mb-1.5 block text-[13px] font-semibold tracking-[.02em] text-white/85"
                    htmlFor="cta-name"
                  >
                    Name
                  </label>
                  <input
                    id="cta-name"
                    name="Full-Name"
                    type="text"
                    placeholder="Your name"
                    className="ctasec-field"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      className="mb-1.5 block text-[13px] font-semibold tracking-[.02em] text-white/85"
                      htmlFor="cta-email"
                    >
                      Email *
                    </label>
                    <input
                      id="cta-email"
                      name="Email"
                      type="email"
                      placeholder="you@company.com"
                      required
                      className="ctasec-field"
                    />
                    <input
                      name="Work-Email"
                      type="email"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      placeholder="you@company.com"
                      className="sr-only"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      className="mb-1.5 block text-[13px] font-semibold tracking-[.02em] text-white/85"
                      htmlFor="cta-phone"
                    >
                      WhatsApp{" "}
                      <span className="font-normal text-body">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="cta-phone"
                      name="Phone Number"
                      type="tel"
                      placeholder="+880 1XXX XXXXXX"
                      className="ctasec-field"
                    />
                  </div>
                </div>

                <fieldset className="min-w-0">
                  <legend className="mb-2 text-[13px] font-semibold tracking-[.02em] text-white/85">
                    Project budget{" "}
                    <span className="font-normal text-body">(optional)</span>
                  </legend>
                  <div className="ctasec-chips">
                    {BUDGETS.map((budget) => (
                      <label className="ctasec-radio" key={budget}>
                        <input
                          type="radio"
                          name="Project Budget"
                          value={budget}
                          className="sr-only"
                        />
                        <span>{budget}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label
                    className="mb-1.5 block text-[13px] font-semibold tracking-[.02em] text-white/85"
                    htmlFor="cta-details"
                  >
                    Project details *
                  </label>
                  <textarea
                    id="cta-details"
                    name="Project Details"
                    required
                    placeholder="What are you building, what's slowing you down, and when do you need it live?"
                    className="ctasec-field ctasec-textarea"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send inquiry
                </Button>

                {status === "success" && (
                  <p
                    className="ctasec-msg is-success"
                    role="status"
                    aria-live="polite"
                  >
                    Thanks! Your message has been received. I&apos;ll get back
                    to you within one working day.
                  </p>
                )}
                {status === "error" && (
                  <p
                    className="ctasec-msg is-error"
                    role="alert"
                    aria-live="assertive"
                  >
                    Something went wrong. Please email me directly at{" "}
                    {SITE.email}.
                  </p>
                )}

                <p className="text-center text-[13px] leading-relaxed text-body">
                  No spam, no sales calls — you get a reply straight from me.
                </p>
              </div>
            </form>
          </div>

          {/* Bottom promise strip */}
          <div className="ctasec-marquee border-t border-white/10">
            <div className="ctasec-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="ctasec-group"
                  data-dup={copy === 1 ? "true" : undefined}
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {MARQUEE_ITEMS.map((item) => (
                    <span key={item} className="ctasec-item">
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
