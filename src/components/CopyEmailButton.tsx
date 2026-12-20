"use client";

import { SITE } from "@/data/site";
import { useToast } from "@/components/chrome/Toast";
import Button from "@/components/Button";

export default function CopyEmailButton({
  label = "Copy email",
}: {
  label?: string;
}) {
  const toast = useToast();
  return (
    <Button
      variant="ghost"
      className="mag text-ink"
      onClick={() =>
        navigator.clipboard?.writeText(SITE.email).then(
          () => toast("Email copied"),
          () => toast(SITE.email),
        )
      }
    >
      {label}
    </Button>
  );
}
