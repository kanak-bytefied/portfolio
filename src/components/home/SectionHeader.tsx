"use client";

import Link from "next/link";
import Button from "@/components/Button";
import { Words } from "@/components/motion/anim";
import { ArrowIcon } from "@/components/icons";

interface SectionHeaderProps {
  heading: string;
  subtext: string;
  linkHref?: string;
  linkLabel?: string;
  index: string;
  eyebrow: string;
  target?: string;
  rel?: string;
  theme?: "ink" | "paper" | "accent";
  linkVariant?: "plain" | "text-button";
}

export function SectionHeader({
  heading,
  subtext,
  linkHref,
  linkLabel,
  target,
  rel,
  theme = "ink",
  linkVariant = "plain",
}: SectionHeaderProps) {
  const isPaper = theme === "paper";
  const isAccent = theme === "accent";
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h2 className="h2 split reveal">
          <Words text={heading} />
        </h2>
        <p
          className={`mt-4 text-lg max-w-xl ${
            isAccent
              ? "text-ink/75"
              : isPaper
                ? "text-body-paper"
                : "text-body"
          }`}
        >
          {subtext}
        </p>
      </div>
      {linkHref && linkLabel ? (
        linkVariant === "text-button" ? (
          <Button
            variant="text"
            href={linkHref}
            target={target}
            rel={rel}
            className={`shrink-0 ${isAccent || isPaper ? "text-ink" : "text-white"}`}
          >
            {linkLabel}
          </Button>
        ) : (
          <Link
            href={linkHref}
            target={target}
            rel={rel}
            className={`inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-semibold whitespace-nowrap hover:underline transition-colors ${
              isAccent || isPaper ? "text-ink" : "text-body"
            }`}
          >
            {linkLabel} <ArrowIcon className="h-4 w-4 shrink-0" />
          </Link>
        )
      ) : null}
    </div>
  );
}
