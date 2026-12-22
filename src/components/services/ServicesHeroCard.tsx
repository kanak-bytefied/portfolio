"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuBot,
  LuCode,
  LuGlobe,
  LuLayers,
  LuMessageSquare,
  LuPlug,
} from "react-icons/lu";
import { SERVICES } from "@/data/services";
import { useIsActive } from "@/components/motion/useIsActive";
import { isCalm } from "@/lib/scroll";

const SERVICE_ICONS: Record<string, IconType> = {
  automation: LuBot,
  saas: LuLayers,
  fullstack: LuCode,
  websites: LuGlobe,
  chatbot: LuMessageSquare,
  integration: LuPlug,
};

/**
 * Services hero right-column card, styled after the home hero lead-pipeline
 * card: dark panel, orange live dot and rows that cycle through an active
 * state. Each row links to its service block below.
 */
export default function ServicesHeroCard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const enabled = useIsActive(rootRef);
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!enabled || isCalm()) return;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setActive((i) => (i + 1) % SERVICES.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, [enabled]);

  return (
    <div ref={rootRef} className="relative isolate">
      <div
        className="glow-bg hidden lg:block"
        style={{ right: "-120px", top: "-60px" }}
        aria-hidden="true"
      />
      <div className="pcard relative p-5 xl:p-6">
        <div className="mb-5 flex items-center justify-between px-1">
          <p className="text-[15px] font-medium text-white">services</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[.10] px-3 py-1 text-[14px] font-medium text-white">
            <span className="pipe-dot" aria-hidden="true" />
            6 available
          </span>
        </div>

        <ol
          className="shero-list"
          aria-label="Services"
          onPointerEnter={() => {
            pausedRef.current = true;
          }}
          onPointerLeave={() => {
            pausedRef.current = false;
          }}
        >
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.id] ?? LuBot;
            const on = i === active;
            return (
              <li key={service.id} className="pnode" data-state={on ? "active" : "idle"}>
                <a
                  href={`#${service.id}`}
                  className="flex w-full items-center gap-3 text-left"
                  onFocus={() => setActive(i)}
                >
                  <span className="pico" aria-hidden="true">
                    <span className="n">
                      <Icon className="h-4 w-4" />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="ptitle block truncate">{service.name}</span>
                    <span className="pstat block truncate">
                      {service.tags.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 text-[12px] font-semibold tabular-nums ${
                      on ? "text-accent" : "text-body"
                    }`}
                  >
                    {service.weeks} {service.weeks > 1 ? "wks" : "wk"}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <p className="mt-5 border-t border-white/[.08] px-1 pt-4 text-[15px] text-body">
          Typical build:{" "}
          <span className="font-semibold text-accent tabular-nums">
            1–6 weeks
          </span>
          . Fixed scope and price.
        </p>
      </div>
    </div>
  );
}
