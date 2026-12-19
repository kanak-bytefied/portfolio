"use client";

import Link from "next/link";
import { Words } from "@/components/motion/anim";
import { ArrowIcon } from "@/components/icons";
import { SectionEyebrow } from "@/components/home/SectionEyebrow";

interface SectionHeaderProps {
  heading: string;
  subtext: string;
  linkHref: string;
  linkLabel: string;
  index: string;
  eyebrow: string;
  target?: string;
  rel?: string;
  theme?: "ink" | "paper";
}

export function SectionHeader({
  heading,
  subtext,
  linkHref,
  linkLabel,
  index,
  eyebrow,
  target,
  rel,
  theme = "ink",
}: SectionHeaderProps) {
  const isPaper = theme === "paper";
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <SectionEyebrow index={index} label={eyebrow} theme={theme} />
        <h2 className="h2 split reveal">
          <Words text={heading} />
        </h2>
        <p
          className={`mt-4 text-lg max-w-xl ${isPaper ? "text-body-paper" : "text-body"}`}
        >
          {subtext}
        </p>
      </div>
      <Link
        href={linkHref}
        target={target}
        rel={rel}
        className={`inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-semibold whitespace-nowrap hover:underline transition-colors ${
          isPaper ? "text-ink" : "text-body"
        }`}
      >
        {linkLabel} <ArrowIcon className="h-4 w-4 shrink-0" />
      </Link>
    </div>
  );
}
