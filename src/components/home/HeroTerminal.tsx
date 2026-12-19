"use client";

import { useEffect, useRef } from "react";
import { LuCircleCheck, LuRotateCw } from "react-icons/lu";
import { HERO_TERMINAL, HERO_TERMINAL_UI } from "@/data/home";
import { useIsActive } from "@/components/motion/useIsActive";
import { useTerminalRun } from "@/components/home/useTerminalRun";

function formatElapsed(ms: number) {
  const seconds = (ms / 1000).toFixed(1).padStart(4, "0");
  return `${seconds}${HERO_TERMINAL_UI.elapsedSuffix}`;
}

export default function HeroTerminal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const enabled = useIsActive(rootRef);
  const {
    scenarioIndex,
    setScenario,
    replay,
    typed,
    shown,
    resolved,
    finished,
    elapsedMs,
  } = useTerminalRun(HERO_TERMINAL.scenarios, enabled);

  const scenario =
    HERO_TERMINAL.scenarios[scenarioIndex] ?? HERO_TERMINAL.scenarios[0];
  const lineCount = scenario.lines.length;
  const typedCommand = scenario.command.slice(0, typed);
  const progress = (resolved / lineCount) * 100;
  const showCaret = enabled && !finished;
  const offsets = scenario.lines.map((_, i) =>
    scenario.lines.slice(0, i).reduce((sum, item) => sum + item.ms, 0),
  );

  const description = `${HERO_TERMINAL_UI.ariaPrefix}, ${scenario.tab}: ${scenario.result.summary}`;

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    body.scrollTop = body.scrollHeight;
  }, [shown, finished, scenarioIndex, typed]);

  useEffect(() => {
    const list = tabListRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>(
      '[role="tab"][aria-selected="true"]',
    );
    if (!active) return;
    const left = active.offsetLeft;
    const right = left + active.offsetWidth;
    if (left < list.scrollLeft) list.scrollLeft = left;
    else if (right > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = right - list.clientWidth;
    }
  }, [scenarioIndex]);

  return (
    <div ref={rootRef} className="relative">
      <p className="sr-only">{description}</p>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 z-0 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(255 122 26 / 0.15), transparent 70%)",
        }}
      />
      <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#070A12] font-mono shadow-2xl shadow-black/40">
        <div className="flex h-11 items-center gap-2 border-b border-white/10 bg-white/5 px-4">
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <div
            ref={tabListRef}
            role="tablist"
            aria-label={HERO_TERMINAL_UI.tabsLabel}
            className="scrollbar-hide relative -mx-1.5 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto px-1.5 py-2"
          >
            {HERO_TERMINAL.scenarios.map((item, i) => {
              const active = i === scenarioIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScenario(i)}
                  className={`relative flex h-6 shrink-0 items-center whitespace-nowrap text-[14px] leading-5 transition-colors ${
                    active ? "text-white" : "text-body hover:text-white"
                  }`}
                >
                  {item.tab}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="relative ml-auto shrink-0 text-[14px] leading-5 text-body tabular-nums">
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-full mr-1 h-4 w-px -translate-y-1/2 bg-white/15"
            />
            {formatElapsed(elapsedMs)}
          </span>
        </div>

        <div
          ref={bodyRef}
          aria-hidden="true"
          className="scrollbar-hide h-[440px] overflow-y-auto px-5 py-4 text-[14px] leading-5"
        >
          <div className="whitespace-pre-wrap break-words">
            <span className="text-body">
              {HERO_TERMINAL.host}
              {HERO_TERMINAL_UI.hostSuffix}
            </span>{" "}
            <span className="text-accent">{HERO_TERMINAL_UI.prompt}</span>{" "}
            <span className="text-white">{typedCommand}</span>
            {showCaret && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-2 animate-[term-blink_1s_steps(1,end)_infinite] bg-accent align-middle"
              />
            )}
          </div>

          {scenario.lines.slice(0, shown).map((line, i) => {
            const lineResolved = i < resolved;
            return (
              <div
                key={`${scenario.id}-${i}`}
                className="mt-3 animate-[term-line-in_150ms_ease-out_both]"
              >
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-body tabular-nums">
                    {HERO_TERMINAL_UI.offsetPrefix}
                    {(offsets[i] / 1000).toFixed(1)}
                    {HERO_TERMINAL_UI.secondsSuffix}
                  </span>
                  <span className="font-semibold text-white">{line.step}</span>
                  {!lineResolved ? (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 shrink-0 animate-[term-spin_0.8s_linear_infinite] rounded-full border-2 border-accent/20 border-t-accent"
                    />
                  ) : line.status === "ok" ? (
                    <span className="rounded bg-accent/15 px-2 py-0 text-[14px] leading-5 text-accent">
                      {HERO_TERMINAL_UI.ok}
                    </span>
                  ) : (
                    <span className="rounded border border-white/20 px-2 py-0 text-[14px] leading-5 text-body">
                      {HERO_TERMINAL_UI.wait}
                    </span>
                  )}
                </div>
                <p className="mt-1 break-words border-l border-white/15 pl-3 text-[#B8C0CC]">
                  {line.text}
                </p>
              </div>
            );
          })}

          {finished && (
            <div className="mt-4 animate-[term-line-in_200ms_ease-out_both] border-t border-dashed border-white/15 pt-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <LuCircleCheck
                  className="h-[18px] w-[18px] shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="font-semibold text-white">
                  {`${HERO_TERMINAL_UI.donePrefix} ${scenario.result.seconds}${HERO_TERMINAL_UI.secondsSuffix}`}
                </span>
                <span className="min-w-0 break-words text-body">
                  {scenario.result.summary}
                </span>
              </div>
              <div className="mt-3">
                <span className="inline-flex items-center rounded-full border border-accent/40 px-3 py-0.5 text-[14px] leading-5 text-accent">
                  {scenario.result.metric}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex h-12 items-center justify-between gap-3 border-t border-white/10 bg-white/5 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              aria-hidden="true"
              className="h-1.5 w-[140px] shrink-0 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="whitespace-nowrap text-[14px] leading-5 text-body">
              {resolved}/{lineCount} {HERO_TERMINAL_UI.stepsSuffix}
            </span>
          </div>
          <button
            type="button"
            onClick={replay}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 text-[14px] font-semibold leading-5 text-white transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <LuRotateCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            {HERO_TERMINAL_UI.replay}
          </button>
        </div>
      </div>
    </div>
  );
}
