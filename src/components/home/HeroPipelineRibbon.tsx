"use client";

import { Fragment, useRef } from "react";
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

export default function HeroPipelineRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useIsActive(ref);
  const steps = HERO_PIPELINE.steps;
  const stepCount = steps.length;
  const { index } = usePipelineLoop(stepCount, enabled);
  const { footer } = HERO_PIPELINE;
  const activeStep =
    index >= 0 && index < stepCount ? (steps[index] ?? steps[0]) : steps[0];
  const caption =
    index >= stepCount
      ? `${footer.prefix} ${footer.value.toFixed(1)} ${footer.unit}. ${footer.suffix}`
      : `${activeStep.label}. ${activeStep.detail}`;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated automated lead pipeline"
      className="mx-auto mt-6 w-full max-w-sm lg:hidden"
    >
      <div aria-hidden="true">
        <div className="flex w-full items-center">
          {steps.map((step, i) => {
            const state =
              i < index ? "done" : i === index ? "active" : "idle";
            const Icon =
              state === "done" ? LuCheck : STEP_ICONS[step.id] ?? LuInbox;
            return (
              <Fragment key={step.id}>
                <div
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 ${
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
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                {i < stepCount - 1 && (
                  <div className="h-0.5 min-w-0 flex-1 overflow-hidden bg-white/10">
                    <div
                      className="h-full bg-accent transition-[width] duration-500 ease-out"
                      style={{ width: index > i ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
        <p className="mt-1.5 min-h-10 text-center text-sm leading-5 text-body text-balance">
          {caption}
        </p>
      </div>
    </div>
  );
}
