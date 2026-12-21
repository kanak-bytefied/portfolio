"use client";

import { useRef } from "react";
import {
  AgencyIcon,
  BrandIcon,
  CheckIcon,
  CrossIcon,
  FreelancerIcon,
  TeamIcon,
  ToolsIcon,
} from "./CompareIcons";
import { useReveal } from "@/components/motion/useReveal";
import {
  COMPARE_ROWS,
  COMPARE_SECTION,
  type CompareRow,
} from "@/data/home";

const ICONS = {
  monks: BrandIcon,
  team: TeamIcon,
  agency: AgencyIcon,
  freelancer: FreelancerIcon,
  tools: ToolsIcon,
} as const;

function CompareRowItem({ row }: { row: CompareRow }) {
  const Icon = ICONS[row.icon];

  return (
    <>
      <div className="dm-compare-left">
        <span
          className={`dm-compare-icon ${
            row.featured ? "dm-compare-icon--featured" : "dm-compare-icon--blue"
          }`}
        >
          <Icon />
        </span>
        <div className="dm-compare-text">
          <h3 className="dm-compare-name">{row.platform}</h3>
          <p
            className={`dm-compare-desc ${
              row.mutedDescription
                ? "dm-compare-desc--muted"
                : "dm-compare-desc--full"
            }`}
          >
            {row.description}
          </p>
        </div>
      </div>
      {row.features.map((on, index) => (
        <div key={index} className="dm-compare-cell">
          {on ? (
            <span className="dm-compare-mark dm-compare-mark--check">
              <CheckIcon />
            </span>
          ) : (
            <span className="dm-compare-mark dm-compare-mark--cross">
              <CrossIcon />
            </span>
          )}
        </div>
      ))}
    </>
  );
}

export default function CompareSection() {
  const scopeRef = useRef<HTMLDivElement>(null);
  useReveal(scopeRef, ".cmp-row", { stagger: 0.08 });

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="relative py-16 md:py-24"
    >
      <div className="wrap">
        <div
          ref={scopeRef}
          className="relative overflow-hidden rounded-[2rem] bg-[#0a0a0a] px-4 py-14 sm:px-6 md:px-10 md:py-20"
        >
          <img
            src="/compare/shade.avif"
            alt=""
            aria-hidden="true"
            className="dm-compare-top-shade"
            loading="lazy"
          />

          <div className="relative z-10 mx-auto w-full max-w-[78.25rem]">
            <div className="dm-compare-head">
              <span className="dm-compare-tag">{COMPARE_SECTION.tag}</span>
              <h2 id="compare-heading" className="dm-compare-title">
                <span className="dm-compare-italic">Design Monks’s</span>{" "}
                Alternative?
                <br />
                <span className="dm-compare-italic">Think</span> One More Time!
              </h2>
            </div>

            <div className="dm-compare-table">
              <div className="dm-compare-headrow">
                {COMPARE_SECTION.columns.map((column, index) => (
                  <div
                    key={column}
                    className={`dm-compare-head-label ${
                      index === 0 ? "" : "dm-compare-head-label--center"
                    }`}
                  >
                    {column}
                  </div>
                ))}
              </div>

              <div className="dm-compare-list">
                <div className="dm-compare-bg">
                  <div className="dm-compare-first cmp-row">
                    <CompareRowItem row={COMPARE_ROWS[0]} />
                  </div>
                  <img
                    src="/compare/glow-right.avif"
                    alt=""
                    aria-hidden="true"
                    className="dm-compare-glow dm-compare-glow-right"
                    loading="lazy"
                  />
                  <img
                    src="/compare/glow-left.avif"
                    alt=""
                    aria-hidden="true"
                    className="dm-compare-glow dm-compare-glow-left"
                    loading="lazy"
                  />
                </div>

                {COMPARE_ROWS.slice(1).map((row) => (
                  <div key={row.platform} className="dm-compare-sec cmp-row">
                    <CompareRowItem row={row} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <img
            src="/compare/cursor.avif"
            alt=""
            aria-hidden="true"
            className="dm-compare-cursor"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}