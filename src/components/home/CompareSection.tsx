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
          <p className="dm-compare-desc">{row.description}</p>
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
  const scopeRef = useRef<HTMLElement>(null);
  useReveal(scopeRef, ".cmp-row", { stagger: 0.08 });

  return (
    <section
      id="compare"
      ref={scopeRef}
      aria-labelledby="compare-heading"
      className="dm-compare-section"
    >
      <div className="dm-compare-container">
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
    </section>
  );
}