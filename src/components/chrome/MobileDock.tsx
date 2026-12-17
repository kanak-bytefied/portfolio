"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/site";

/** Icon per route href, sized for the dock's 18px slot. */
const ICONS: Record<string, ReactNode> = {
  "/": (
    <>
      <path d="M3 10.7 12 3l9 7.7" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M10 21v-6h4v6" />
    </>
  ),
  "/services": (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  "/projects": (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path d="M3 12h18" />
    </>
  ),
  "/case-study": (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5Z" />
    </>
  ),
  "/about": (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.7-3.4 3.5-5.5 7-5.5s6.3 2.1 7 5.5" />
    </>
  ),
};

/** Floating bottom navigation for phones: the top bar keeps only the logo and
 *  the "Let's talk" CTA, so every route stays one tap away without a menu
 *  overlay. Hidden from md up, where the header shows the full nav. */
export default function MobileDock() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-60 md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between rounded-[1.35rem] border border-white/10 bg-ink/85 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        {NAV_LINKS.map((link) => {
          const active = isActive(link.href);
          return (
            <li key={link.href} className="flex-1">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-[9px] font-semibold leading-none whitespace-nowrap transition-colors sm:text-[10px] ${
                  active ? "text-accent" : "text-white/55 hover:text-white"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-xl transition-colors ${
                    active ? "bg-accent text-ink" : "bg-white/5 text-white/70"
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[link.href]}
                  </svg>
                </span>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

