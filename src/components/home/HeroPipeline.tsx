"use client";

import { useRef } from "react";
import type { IconType } from "react-icons";
import {
  LuCheck,
  LuDatabase,
  LuGauge,
  LuInbox,
  LuSend,
  LuSparkles,
} from "react-icons/lu";
import { HERO_PIPELINE } from "@/data/home";
import { useIsActive } from "@/components/motion/useIsActive";
import { usePipelineLoop } from "@/components/home/usePipelineLoop";

const STEP_ICONS: Record<string, IconType> = {
  form: LuInbox,
  read: LuSparkles,
  score: LuGauge,
  crm: LuDatabase,
  reply: LuSend,
};

export default function HeroPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useIsActive(ref);
  const steps = HERO_PIPELINE.steps;
  const stepCount = steps.length;
  const { index } = usePipelineLoop(stepCount, enabled);
  const { footer } = HERO_PIPELINE;
  const handled = (
    (Math.min(index + 1, stepCount) / stepCount) *
    footer.value
  ).toFixed(1);
  const fill = Math.min(Math.max(index + 1, 0), stepCount) / stepCount;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated example of an automated lead pipeline"
      className="relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 z-0 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(255 122 26 / 0.2), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="relative z-10 rounded-[1.75rem] border border-white/10 bg-panel p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium tracking-[0.06em] text-white">
            {HERO_PIPELINE.title}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-sm font-medium text-white">
            <span className="relative flex h-2 w-2 items-center justify-center">
              {enabled && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:hidden" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {HERO_PIPELINE.status}
          </span>
        </div>

        <div className="relative mt-6">
          <div
            className="absolute inset-y-0 left-5 w-0.5 -translate-x-1/2 bg-white/10"
            aria-hidden="true"
          >
            <div
              className="relative w-full bg-accent transition-[height] duration-500 ease-out"
              style={{ height: `${fill * 100}%` }}
            >
              {index >= 0 && (
                <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent" />
              )}
            </div>
          </div>
          <ol className="relative space-y-2">
            {steps.map((step, i) => {
              const state =
                i < index ? "done" : i === index ? "active" : "idle";
              const Icon =
                state === "done" ? LuCheck : STEP_ICONS[step.id] ?? LuInbox;
              return (
                <li
                  key={step.id}
                  className="flex min-h-16 items-center gap-4"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 ${
                      state === "active"
                        ? "border-accent bg-accent text-ink"
                        : state === "done"
                          ? "border-accent bg-transparent text-accent"
                          : "border-white/15 bg-transparent text-body"
                    }`}
                    style={
                      state === "active"
                        ? { boxShadow: "0 0 0 6px rgb(255 122 26 / 0.15)" }
                        : undefined
                    }
                  >
                    <Icon
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] font-semibold leading-snug text-white">
                      {step.label}
                    </p>
                    <p className="text-sm leading-snug text-body">
                      {step.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-white/10 pt-4 text-sm">
          <span className="text-body">{footer.prefix}</span>
          <span className="font-display text-xl font-extrabold leading-none text-white tabular-nums">
            {handled}
            <span className="ml-0.5 text-sm font-bold">{footer.unit}</span>
          </span>
          <span className="text-body">{footer.suffix}</span>
        </div>
      </div>
    </div>
  );
}
