"use client";

import { useEffect, useState } from "react";
import { isCalm } from "@/lib/scroll";

export function usePipelineLoop(stepCount: number, enabled: boolean) {
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    if (isCalm()) {
      if (index !== stepCount) {
        // Reduced motion: show the final all-done state with no timer.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIndex(stepCount);
      }
      return;
    }
    if (!enabled) return;

    const delay = index < 0 ? 600 : index >= stepCount ? 1800 : 900;
    const timer = window.setTimeout(() => {
      setIndex((current) => {
        if (current < 0) return 0;
        if (current >= stepCount) return -1;
        return current + 1;
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [enabled, index, stepCount]);

  return { index };
}
