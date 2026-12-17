"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cur = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [isFine, setIsFine] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setIsFine(window.matchMedia("(hover:hover) and (pointer:fine)").matches);
  }, []);

  useEffect(() => {
    if (!mounted || !isFine) return;
    const c = cur.current,
      d = dot.current;
    if (!c || !d) return;
    let x = -100,
      y = -100,
      cx = x,
      cy = y,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate(${x}px,${y}px)`;
      const v = (e.target as HTMLElement).closest<HTMLElement>("[data-cur]");
      c.classList.toggle("big", !!v);
      c.textContent = v?.dataset.cur || "";
    };
    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      c.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [isFine, mounted]);

  return (
    <>
      {mounted && isFine && (
        <>
          <div id="cur" ref={cur} aria-hidden="true" />
          <div id="dot" ref={dot} aria-hidden="true" />
        </>
      )}
    </>
  );
}
