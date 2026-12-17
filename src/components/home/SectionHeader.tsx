"use client";

import Link from "next/link";
import { Words } from "@/components/motion/anim";
import { ArrowIcon } from "@/components/icons";

interface SectionHeaderProps {
  heading: string;
  subtext: string;
  linkHref: string;
  linkLabel: string;
  target?: string;
  rel?: string;
}

export function SectionHeader({
  heading,
  subtext,
  linkHref,
  linkLabel,
  target,
  rel,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h2 className="h2 split reveal">
          <Words text={heading} />
        </h2>
        <p className="mt-4 text-lg text-body max-w-xl">
          {subtext}
        </p>
      </div>
      <Link
        href={linkHref}
        target={target}
        rel={rel}
        className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[15px] text-body whitespace-nowrap hover:underline transition-colors"
      >
        {linkLabel} <ArrowIcon className="h-4 w-4 shrink-0" />
      </Link>
    </div>
  );
}
