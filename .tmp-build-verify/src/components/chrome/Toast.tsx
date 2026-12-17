"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  const [on, setOn] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((m: string) => {
    setMsg(m);
    setOn(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setOn(false), 2400);
  }, []);

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div
        role="status"
        className={`fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-85 rounded-full bg-paper text-ink px-6 py-3 text-sm font-semibold shadow-2xl whitespace-nowrap transition-all duration-500 md:bottom-5 ${
          on ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0"
        }`}
      >
        {msg}
      </div>
    </ToastCtx.Provider>
  );
}
