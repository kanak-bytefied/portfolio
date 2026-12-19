"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isCalm } from "@/lib/scroll";

type TerminalScenario = {
  readonly command: string;
  readonly lines: readonly {
    readonly ms: number;
    readonly status: string;
  }[];
  readonly result: {
    readonly seconds: number;
  };
};

type RunState = {
  typed: number;
  shown: number;
  resolved: number;
  finished: boolean;
  elapsedMs: number;
};

const EMPTY_RUN: RunState = {
  typed: 0,
  shown: 0,
  resolved: 0,
  finished: false,
  elapsedMs: 0,
};

function finalRun(scenario: TerminalScenario): RunState {
  return {
    typed: scenario.command.length,
    shown: scenario.lines.length,
    resolved: scenario.lines.length,
    finished: true,
    elapsedMs: Math.round(scenario.result.seconds * 1000),
  };
}

export function useTerminalRun(
  scenarios: readonly TerminalScenario[],
  enabled: boolean,
) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const interactedRef = useRef(false);
  const [run, setRun] = useState<RunState>(EMPTY_RUN);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    clearTimers();
    const scenario = scenarios[scenarioIndex] ?? scenarios[0];
    if (!scenario) return;

    const totalMs = Math.round(scenario.result.seconds * 1000);

    if (isCalm()) {
      // Reduced motion: no timers, show the chosen scenario in its final state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRun(finalRun(scenario));
      return;
    }

    if (!enabled) return;

    // Every start, restart, scenario switch or re-entry restarts from scratch.
    setRun(EMPTY_RUN);

    const schedule = (fn: () => void, delay: number) => {
      const id = window.setTimeout(fn, delay);
      timersRef.current.push(id);
    };

    const command = scenario.command;
    const typeInterval = 28;
    for (let charCount = 1; charCount <= command.length; charCount++) {
      schedule(() => {
        setRun((prev) => ({ ...prev, typed: charCount }));
      }, charCount * typeInterval);
    }

    const firstLineAt = command.length * typeInterval + 250;
    let cursor = firstLineAt;
    let done = false;
    let elapsedStartedAt = 0;

    const tickElapsed = () => {
      if (done) return;
      const elapsed = Math.min(
        totalMs,
        Math.round(performance.now() - elapsedStartedAt),
      );
      setRun((prev) => (prev.finished ? prev : { ...prev, elapsedMs: elapsed }));
      if (elapsed < totalMs) schedule(tickElapsed, 100);
    };

    scenario.lines.forEach((line, i) => {
      const isLast = i === scenario.lines.length - 1;

      schedule(() => {
        setRun((prev) => ({ ...prev, shown: i + 1 }));
        if (i === 0) {
          elapsedStartedAt = performance.now();
          schedule(tickElapsed, 100);
        }
      }, cursor);

      cursor += line.ms;

      schedule(() => {
        if (isLast) done = true;
        setRun((prev) => ({
          ...prev,
          resolved: i + 1,
          ...(isLast ? { finished: true, elapsedMs: totalMs } : {}),
        }));

        if (isLast && !interactedRef.current) {
          schedule(() => {
            if (interactedRef.current || scenarios.length === 0) return;
            setScenarioIndex((prev) => (prev + 1) % scenarios.length);
            setRunId((prev) => prev + 1);
          }, 3500);
        }
      }, cursor);
    });

    return clearTimers;
  }, [clearTimers, enabled, runId, scenarioIndex, scenarios]);

  const setScenario = useCallback(
    (i: number) => {
      const total = scenarios.length;
      const next = total === 0 ? 0 : ((i % total) + total) % total;
      const nextScenario = scenarios[next];
      interactedRef.current = true;
      setInteracted(true);
      setRun(
        nextScenario && isCalm() ? finalRun(nextScenario) : EMPTY_RUN,
      );
      setScenarioIndex(next);
      setRunId((prev) => prev + 1);
    },
    [scenarios],
  );

  const replay = useCallback(() => {
    const scenario = scenarios[scenarioIndex] ?? scenarios[0];
    interactedRef.current = true;
    setInteracted(true);
    setRun(scenario && isCalm() ? finalRun(scenario) : EMPTY_RUN);
    setRunId((prev) => prev + 1);
  }, [scenarioIndex, scenarios]);

  return {
    scenarioIndex,
    setScenario,
    replay,
    typed: run.typed,
    shown: run.shown,
    resolved: run.resolved,
    finished: run.finished,
    elapsedMs: run.elapsedMs,
    interacted,
  };
}
