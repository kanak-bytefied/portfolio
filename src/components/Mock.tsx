import type { CaseStudy } from "@/data/cases";

const box = "rounded-xl bg-white text-[#030719] shadow-2xl";

export default function Mock({ kind }: { kind: CaseStudy["mockKind"] }) {
  if (kind === "chat")
    return (
      <div className={`${box} p-5 space-y-3 w-full max-w-sm`}>
        <div className="mk rounded-2xl rounded-bl-none bg-paper p-3 w-4/5">
          Where is my order?
        </div>
        <div className="mk rounded-2xl rounded-br-none bg-accent p-3 ml-auto w-4/5">
          It ships today. Here is your tracking link.
        </div>
        <div className="mk text-sm text-body">
          Drafted by AI, approved by a person
        </div>
      </div>
    );
  if (kind === "chart")
    return (
      <div className={`${box} p-5 w-full max-w-sm`}>
        <div className="text-sm text-body">Monthly revenue</div>
        <div className="font-display font-extrabold text-4xl">$48,200</div>
        <div className="mt-4 flex items-end gap-2 h-28">
          {[35, 48, 42, 60, 57, 76, 70, 96].map((h, i) => (
            <i
              key={i}
              className={`mk flex-1 rounded-t ${i > 5 ? "bg-accent-soft" : "bg-ink/15"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  if (kind === "shop")
    return (
      <div className={`${box} p-4 w-60 rounded-4xl! border-4 border-ink`}>
        <div className="font-display font-bold text-lg mb-3">Your order</div>
        {["Flat white", "Butter croissant", "Cold brew"].map((x, i) => (
          <div
            key={x}
            className="mk flex justify-between rounded-xl bg-paper p-3 mb-2 text-sm"
          >
            <span>{x}</span>
            <b>${[4, 3, 5][i]}</b>
          </div>
        ))}
        <div className="mk rounded-full bg-ink text-white text-center py-3 text-sm">
          Pay $12
        </div>
      </div>
    );
  return (
    <div className="w-full max-w-sm space-y-3 text-left">
      {[
        "New lead from website",
        "Scored 92 out of 100",
        "Sent to sales on Slack",
        "Follow-up email sent",
      ].map((x, i) => (
        <div
          key={x}
          className={`mk ${box} p-4 flex gap-3 items-center text-ink`}
          style={{ marginLeft: i * 14 }}
        >
          <span className="w-3 h-3 rounded-full bg-accent-soft shrink-0" />
          {x}
        </div>
      ))}
    </div>
  );
}

