"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SOCIAL_LINKS, hasRealValue } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Magnetic } from "../motion/FloatArt";

const SERVICE_ICONS: Record<string, ReactNode> = {
  automation: (
    <>
      <path d="M12 8V4" />
      <path d="M8 4h8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M9 14h.01M15 14h.01" />
    </>
  ),
  saas: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  fullstack: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="M13.5 6l-3 12" />
    </>
  ),
  websites: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.6 3.9 5.7 3.9 9s-1.4 6.4-3.9 9c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z" />
    </>
  ),
  chatbot: (
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z" />
  ),
  integration: (
    <>
      <path d="M10 14a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 10a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </>
  ),
};

const ArrowRight = ({
  className = "h-4.25 w-4.25",
}: {
  className?: string;
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [svcOpen, setSvcOpen] = useState(false);
  const [activeSvc, setActiveSvc] = useState(0);
  const svcTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSvc = () => {
    if (svcTimer.current) clearTimeout(svcTimer.current);
    setSvcOpen(true);
  };
  const closeSvc = () => {
    if (svcTimer.current) clearTimeout(svcTimer.current);
    svcTimer.current = setTimeout(() => {
      setSvcOpen(false);
      setActiveSvc(0);
    }, 150);
  };
  const activeService = SERVICES[activeSvc] ?? SERVICES[0];

  useEffect(
    () => () => {
      if (svcTimer.current) clearTimeout(svcTimer.current);
    },
    [],
  );

  useEffect(() => {
    let ly = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
      setHidden(y > ly && y > 300);
      ly = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setSvcOpen(false);
    setActiveSvc(0);
  }

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  // Hide any social link whose URL is not set yet.
  const socialLinks = SOCIAL_LINKS.filter((l) => hasRealValue(l.href));

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.75 w-full bg-accent origin-left z-80"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header
        id="nav"
        className="fixed top-3 inset-x-0 z-60 transition-transform duration-500"
        style={{ transform: hidden && !svcOpen ? "translateY(-120%)" : "" }}
      >
        <div className="wrap relative">
          <nav className="flex items-center justify-between rounded-full bg-ink/70 backdrop-blur-xl border border-white/10 pl-6 pr-2 py-3">
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="SUMAN home"
            >
              <Image
                src="/images/logo.png"
                alt="SUMAN â€” Creative Developer"
                width={1888}
                height={539}
                priority
                className="h-9 w-auto md:h-10"
              />
            </Link>
            <ul className="hidden md:flex items-center gap-8 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li
                  key={l.href}
                  className="flex items-center"
                  onMouseEnter={l.href === "/services" ? openSvc : undefined}
                  onMouseLeave={l.href === "/services" ? closeSvc : undefined}
                  onFocus={l.href === "/services" ? openSvc : undefined}
                  onBlur={(e) => {
                    if (
                      l.href === "/services" &&
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    ) {
                      setSvcOpen(false);
                      setActiveSvc(0);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && l.href === "/services") {
                      setSvcOpen(false);
                      setActiveSvc(0);
                    }
                  }}
                >
                  <Link
                    href={l.href}
                    className={`flex items-center gap-1.5 ${isActive(l.href) ? "text-accent" : ""}`}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    aria-expanded={l.href === "/services" ? svcOpen : undefined}
                    aria-haspopup={l.href === "/services" ? "true" : undefined}
                  >
                    <span className="roll">
                      <span>{l.label}</span>
                      <span>{l.label}</span>
                    </span>
                    {l.href === "/services" && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className={`h-3 w-3 transition-transform duration-200 ${svcOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    )}
                  </Link>
                  {l.href === "/services" && (
                    <div
                      className={`absolute inset-x-0 top-full hidden transition-all duration-200 md:block ${svcOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0 pointer-events-none"}`}
                    >
                      <div className="pt-3">
                        <div className="max-h-[calc(100dvh-116px)] overflow-y-auto overscroll-contain overflow-x-hidden rounded-2xl border border-ink/10 bg-white text-ink shadow-[0_24px_60px_rgba(3,7,25,0.24)]">
                          <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
                            <div className="min-w-0 p-7">
                              <p className="mb-4 text-xs font-medium leading-normal text-body">
                                My Services
                              </p>
                              <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0">
                                {SERVICES.map((s, i) => (
                                  <li key={s.id} className="min-w-0">
                                    <Link
                                      href={`/services#${s.id}`}
                                      tabIndex={svcOpen ? 0 : -1}
                                      aria-current={
                                        activeSvc === i || undefined
                                      }
                                      onClick={() => setSvcOpen(false)}
                                      onMouseEnter={() => setActiveSvc(i)}
                                      onFocus={() => setActiveSvc(i)}
                                      className={`group flex min-h-22 items-start gap-3.5 rounded-[10px] px-3 py-4 text-ink transition-colors duration-150 hover:bg-secondary focus-visible:bg-secondary ${activeSvc === i ? "bg-secondary" : ""}`}
                                    >
                                      <span
                                        className="flex w-7 shrink-0 items-center justify-center pt-px"
                                        style={{
                                          color:
                                            s.id === "websites" ||
                                            s.id === "fullstack"
                                              ? "var(--color-accent-soft)"
                                              : s.color,
                                        }}
                                      >
                                        <svg
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                          className="h-5.75 w-5.75"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        >
                                          {SERVICE_ICONS[s.id]}
                                        </svg>
                                      </span>
                                      <span className="flex min-w-0 flex-1 flex-col gap-1.75">
                                        <span className="text-base font-medium leading-[1.4] tracking-[-0.015em]">
                                          {s.name}
                                        </span>
                                        <span className="line-clamp-2 text-xs font-normal leading-[1.6] text-body">
                                          {s.blurb}
                                        </span>
                                      </span>
                                      <span
                                        aria-hidden="true"
                                        className="mt-1 shrink-0 text-accent-soft opacity-0 transition-all duration-200 transform-[translateX(-4px)] group-hover:opacity-100 group-hover:transform-none group-focus-visible:opacity-100 group-focus-visible:transform-none"
                                      >
                                        <ArrowRight />
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-5 border-t border-ink/10 pt-4">
                                <Link
                                  href="/services"
                                  tabIndex={svcOpen ? 0 : -1}
                                  onClick={() => setSvcOpen(false)}
                                  className="group inline-flex min-h-11 items-center gap-4.5 text-sm font-semibold text-accent-soft hover:underline"
                                >
                                  View all services
                                  <span
                                    aria-hidden="true"
                                    className="inline-flex transition-transform duration-300 group-hover:translate-x-1"
                                  >
                                    <ArrowRight className="h-4.5 w-4.5" />
                                  </span>
                                </Link>
                              </div>
                            </div>
                            <aside
                              className="hidden min-h-92.5 flex-col justify-between gap-8 p-8 text-white lg:flex"
                              style={{
                                 background: `radial-gradient(ellipse at 100% 100%, ${activeService.id === "fullstack" || activeService.id === "websites" ? "rgba(255, 179, 107, 0.5)" : activeService.color}, transparent 75%), var(--color-secondary)`,
                              }}
                            >
                              <div
                                key={activeService.id}
                                className="svc-aside-reveal"
                              >
                                <span className="mb-7 block text-paper">
                                  <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    className="h-9 w-9"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    {SERVICE_ICONS[activeService.id]}
                                  </svg>
                                </span>
                                <p className="mb-3 text-[11px] leading-normal text-paper">
                                  How we can help
                                </p>
                                <h3 className="m-0 font-display text-[26px] font-normal leading-tight tracking-tight">
                                  {activeService.name}
                                </h3>
                                <span className="mt-4 block text-sm leading-[1.7] text-body">
                                  {activeService.headline}
                                </span>
                                <span className="mt-3 block text-xs font-semibold uppercase tracking-wide text-accent">
                                  {activeService.weeks}-week build
                                </span>
                                <Link
                                  href={`/services#${activeService.id}`}
                                  tabIndex={svcOpen ? 0 : -1}
                                  onClick={() => setSvcOpen(false)}
                                  className="group mt-5 inline-flex min-h-12 items-center gap-4 text-sm font-semibold text-white hover:text-paper"
                                >
                                  See Details
                                  <span
                                    aria-hidden="true"
                                    className="inline-flex transition-transform duration-300 group-hover:translate-x-1"
                                  >
                                    <ArrowRight className="h-4.75 w-4.75" />
                                  </span>
                                </Link>
                              </div>
                              <Link
                                href="/#contact"
                                tabIndex={svcOpen ? 0 : -1}
                                onClick={() => setSvcOpen(false)}
                                className="group flex min-h-12 items-center justify-between gap-3 border-t border-white/15 py-3 text-xs leading-normal text-body hover:text-white"
                              >
                                Discuss your project
                                <span
                                  aria-hidden="true"
                                  className="inline-flex transition-transform duration-300 group-hover:translate-x-1"
                                >
                                  <ArrowRight />
                                </span>
                              </Link>
                            </aside>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              {socialLinks.length > 0 && (
                <nav
                  aria-label="Social links"
                  className="mr-3 hidden items-center gap-5 text-sm md:flex"
                >
                  {socialLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </nav>
              )}
              <Magnetic>
                <Link
                  href="/#contact"
                  className="mag inline-block rounded-full bg-accent text-ink font-semibold px-5 py-2.5 text-sm"
                >
                  Let&apos;s talk
                </Link>
              </Magnetic>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}


