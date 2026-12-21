/**
 * DesignMonks "Trusted by 200+ of the world's top brands" section,
 * replicated 1:1 from reference/www.designmonks.co/index.htm (two marquee
 * rows: row 1 left-scrolling, row 2 right-scrolling, each duplicated for a
 * seamless loop). Port the partner lists in data/home.ts when they change.
 */
import Image from "next/image";
import {
  TRUSTED_BY_ROW_1,
  TRUSTED_BY_ROW_2,
  TRUSTED_BY_SECTION,
} from "@/data/home";

const logoAlt = (file: string) =>
  file
    .replace(/^.*_Logo_/, "")
    .replace(/_?\s*mono\.svg$/, "")
    .replace(/[_\s]+$/, "")
    .trim();

const logoRow = (files: readonly string[], label: string, hidden: boolean) => (
  <ul
    className="mq-list flex flex-none items-stretch gap-[var(--gap)]"
    aria-label={hidden ? undefined : label}
    aria-hidden={hidden || undefined}
  >
    {files.map((file) => (
      <li key={file} className="flex items-center justify-center px-2">
        <Image
          src={`/partners/${file}`}
          alt={logoAlt(file)}
          width={160}
          height={40}
          className="h-10 w-auto md:h-12"
          loading="lazy"
        />
      </li>
    ))}
  </ul>
);

export default function TrustedByLogos() {
  return (
    <section
      id="trusted-by"
      aria-labelledby="trusted-by-h"
      className="bg-paper text-ink"
    >
      <div className="wrap py-14 md:py-28">
        <h2
          id="trusted-by-h"
          className="text-center font-display text-2xl font-bold md:text-4xl"
        >
          {TRUSTED_BY_SECTION.heading}
        </h2>
        <div className="mq group/mqwrap mt-8 overflow-hidden md:mt-10">
          <div className="mq-track flex w-max gap-[var(--gap)] animate-[mq_90s_linear_infinite] group-hover/mqwrap:[animation-play-state:paused]">
            {logoRow(TRUSTED_BY_ROW_1, "Trusted by logos, row 1", false)}
            {logoRow(TRUSTED_BY_ROW_1, "", true)}
          </div>
          <div className="mq-track mt-[var(--gap)] flex w-max gap-[var(--gap)] animate-[mqR_40s_linear_infinite] group-hover/mqwrap:[animation-play-state:paused]">
            {logoRow(TRUSTED_BY_ROW_2, "Trusted by logos, row 2", false)}
            {logoRow(TRUSTED_BY_ROW_2, "", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
