/**
 * Two-row project-image marquee (reference hero project thumbnails), placed
 * before the Industry Wins section. Row 1 scrolls left, row 2 right; each row
 * is duplicated for a seamless loop.
 */
import Image from "next/image";
import {
  PROJECT_MARQUEE_ROW_1,
  PROJECT_MARQUEE_ROW_2,
  TRUSTED_BY_SECTION,
} from "@/data/home";

const projectRow = (
  items: readonly { src: string; alt: string }[],
  label: string,
  hidden: boolean,
) => (
  <ul
    className="mq-list flex flex-none items-stretch gap-[var(--gap)]"
    aria-label={hidden ? undefined : label}
    aria-hidden={hidden || undefined}
  >
    {items.map((item) => (
      <li key={item.src} className="flex items-center justify-center px-2">
        <Image
          src={item.src}
          alt={item.alt}
          width={800}
          height={600}
          className="h-40 w-auto md:h-56"
          loading="lazy"
        />
      </li>
    ))}
  </ul>
);

export default function ProjectMarquee() {
  return (
    <section
      id="trusted-by"
      aria-labelledby="trusted-by-h"
      className="overflow-clip rounded-[2rem] bg-paper text-ink"
    >
      <div className="wrap py-14 md:py-28">
        <h2
          id="trusted-by-h"
          className="text-center font-display text-2xl font-bold md:text-4xl"
        >
          {TRUSTED_BY_SECTION.heading}
        </h2>
        <div className="mq mt-8 overflow-hidden md:mt-10">
          <div className="mq-track flex w-max gap-[var(--gap)] animate-[mq_140s_linear_infinite]">
            {projectRow(PROJECT_MARQUEE_ROW_1, "Project images, row 1", false)}
            {projectRow(PROJECT_MARQUEE_ROW_1, "", true)}
          </div>
          <div className="mq-track mt-[var(--gap)] flex w-max gap-[var(--gap)] animate-[mqR_100s_linear_infinite]">
            {projectRow(PROJECT_MARQUEE_ROW_2, "Project images, row 2", false)}
            {projectRow(PROJECT_MARQUEE_ROW_2, "", true)}
          </div>
        </div>
      </div>
    </section>
  );
}
