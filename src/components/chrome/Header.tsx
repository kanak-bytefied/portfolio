"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE, shot } from "@/data/site";
import { SERVICES, SERVICE_SHOT } from "@/data/services";
import { Magnetic } from "../motion/FloatArt";
import { startScroll, stopScroll } from "@/lib/scroll";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [svcOpen, setSvcOpen] = useState(false);
  const svcTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSvc = () => {
    if (svcTimer.current) clearTimeout(svcTimer.current);
    setSvcOpen(true);
  };
  const closeSvc = () => {
    if (svcTimer.current) clearTimeout(svcTimer.current);
    svcTimer.current = setTimeout(() => setSvcOpen(false), 150);
  };

  useEffect(() => () => { if (svcTimer.current) clearTimeout(svcTimer.current); }, []);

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

  useEffect(() => {
    if (open) stopScroll();
    else startScroll();
  }, [open]);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setSvcOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.75 w-full bg-lime origin-left z-80"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header
        id="nav"
        className="fixed top-3 inset-x-0 z-60 transition-transform duration-500"
        style={{ transform: hidden && !open && !svcOpen ? "translateY(-120%)" : "" }}
      >
        <div className="wrap relative">
          <nav className="flex items-center justify-between rounded-full bg-ink/70 backdrop-blur-xl border border-white/10 pl-6 pr-2 py-3">
            <Link href="/" className="font-display font-extrabold text-xl tracking-tight" aria-label="SUMAN home">
              SUMAN<span className="text-lime">✳</span>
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
                    if (l.href === "/services" && !e.currentTarget.contains(e.relatedTarget as Node | null)) setSvcOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && l.href === "/services") setSvcOpen(false);
                  }}
                >
                  <Link
                    href={l.href}
                    className={`flex items-center gap-1.5 ${isActive(l.href) ? "text-lime" : ""}`}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    aria-expanded={l.href === "/services" ? svcOpen : undefined}
                    aria-haspopup={l.href === "/services" ? "true" : undefined}
                  >
                    <span className="roll"><span>{l.label}</span><span>{l.label}</span></span>
                    {l.href === "/services" && (
                      <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${svcOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    )}
                  </Link>
                  {l.href === "/services" && (
                    <div
                      className={`absolute inset-x-0 top-full hidden transition-all duration-200 md:block ${svcOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0 pointer-events-none"}`}
                    >
                      <div className="pt-3">
                        <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
                          <div className="grid grid-cols-2 gap-1 lg:grid-cols-3">
                            {SERVICES.map((s, i) => (
                              <Link
                                key={s.id}
                                href={`/services#${s.id}`}
                                tabIndex={svcOpen ? 0 : -1}
                                onClick={() => setSvcOpen(false)}
                                style={{ transitionDelay: svcOpen ? `${i * 35}ms` : "0ms" }}
                                className={`group flex items-center gap-3 rounded-2xl p-3 transition-[opacity,transform,background-color] duration-200 hover:bg-white/5 ${svcOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                              >
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl" style={{ background: s.color }}>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img src={shot(SERVICE_SHOT[s.id] ?? "flowdesk")} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-110" />
                                  <span aria-hidden="true" className="absolute inset-0 opacity-20 mix-blend-multiply" style={{ background: s.color }} />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-display text-[15px] font-bold leading-tight">{s.name}</span>
                                  <span className="mt-0.5 block line-clamp-2 text-[13px] leading-snug text-white/55">{s.blurb}</span>
                                  <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-lime/80">{s.weeks}-week build</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-4 border-t border-white/10 px-3 pb-1 pt-3">
                            <p className="text-sm text-white/55">AI, SaaS and web — built end to end, launched and supported.</p>
                            <Link
                              href="/services"
                              tabIndex={svcOpen ? 0 : -1}
                              onClick={() => setSvcOpen(false)}
                              className="shrink-0 text-sm font-semibold text-lime hover:underline"
                            >
                              View all services →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <Magnetic>
                <Link href="/#contact" className="mag inline-block rounded-full bg-lime text-ink font-semibold px-5 py-2.5 text-sm">
                  Let&apos;s talk
                </Link>
              </Magnetic>
              <button
                className="md:hidden rounded-full border border-white/20 px-4 text-sm"
                aria-expanded={open}
                aria-controls="menu"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? "Close" : "Menu"}
              </button>
            </div>
          </nav>
        </div>
      </header>
      <div
        id="menu"
        className={`fixed inset-0 z-55 bg-violet ${open ? "flex" : "hidden"} flex-col justify-center px-8 gap-3 font-display font-extrabold text-5xl`}
      >
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <a href={`mailto:${SITE.email}`} className="text-2xl font-sans font-semibold mt-6 underline underline-offset-4">
          {SITE.email}
        </a>
      </div>
    </>
  );
}
