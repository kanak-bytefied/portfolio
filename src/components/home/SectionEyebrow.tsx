interface SectionEyebrowProps {
  index: string;
  label: string;
  theme?: "ink" | "paper";
}

export function SectionEyebrow({
  index,
  label,
  theme = "ink",
}: SectionEyebrowProps) {
  const isPaper = theme === "paper";
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={`font-display text-[13px] font-bold tabular-nums ${
          isPaper ? "text-accent-ink" : "text-accent"
        }`}
      >
        {index}
      </span>
      <div
        aria-hidden="true"
        className={`h-px w-7 shrink-0 ${isPaper ? "bg-ink/20" : "bg-white/20"}`}
      />
      <span
        className={`text-[13px] font-semibold uppercase tracking-[0.14em] ${
          isPaper ? "text-body-paper" : "text-body"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
