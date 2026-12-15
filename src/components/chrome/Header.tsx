"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/data/site";
import { Magnetic } from "../motion/FloatArt";
import { startScroll, stopScroll } from "@/lib/scroll";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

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
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div
        className="fixed top-0 left-0 h-[3px] w-full bg-lime origin-left z-[80]"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header
        id="nav"
        className="fixed top-3 inset-x-0 z-[60] transition-transform duration-500"
        style={{ transform: hidden && !open ? "translateY(-120%)" : "" }}
      >
        <div className="wrap">
          <nav className="flex items-center justify-between rounded-full bg-ink/70 backdrop-blur-xl border border-white/10 pl-6 pr-2 py-3">
            <Link href="/" className="font-display font-extrabold text-xl tracking-tight" aria-label="SUMAN home">
              SUMAN<span className="text-lime">✳</span>
            </Link>
            <ul className="hidden md:flex items-center gap-8 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="flex items-center">
                  <Link href={l.href} className={`flex items-center ${isActive(l.href) ? "text-lime" : ""}`} aria-current={isActive(l.href) ? "page" : undefined}>
                    <span className="roll"><span>{l.label}</span><span>{l.label}</span></span>
                  </Link>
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
        className={`fixed inset-0 z-[55] bg-violet ${open ? "flex" : "hidden"} flex-col justify-center px-8 gap-3 font-display font-extrabold text-5xl`}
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
