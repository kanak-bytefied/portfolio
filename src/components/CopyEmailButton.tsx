"use client";

import { SITE } from "@/data/site";
import { useToast } from "@/components/chrome/Toast";

export default function CopyEmailButton({
  label = "Copy email",
}: {
  label?: string;
}) {
  const toast = useToast();
  return (
    <button
      className="mag rounded-full border-2 border-ink font-semibold px-8 py-5"
      onClick={() =>
        navigator.clipboard?.writeText(SITE.email).then(
          () => toast("Email copied"),
          () => toast(SITE.email),
        )
      }
    >
      {label}
    </button>
  );
}
