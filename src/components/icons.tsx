import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { LuCheck, LuX } from "react-icons/lu";

export function ArrowIcon({ className = "" }: { className?: string }) {
  return <LuArrowRight className={className} aria-hidden="true" />;
}

export function ArrowUpRightIcon({ className = "" }: { className?: string }) {
  return <LuArrowUpRight className={className} aria-hidden="true" />;
}

/** DesignMonks-style "merging" arrow (shaft splits into the head), filled. */
export function MergeArrowIcon({
  className = "",
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
    >
      <path d="M13.75 4.5C13.75 7.48733 16.7351 10.7868 21.3027 10.9902L21.75 11V13C16.931 13 13.75 16.4162 13.75 19.5H11.75C11.75 16.9994 13.1355 14.6064 15.3682 13H2.25V11H15.3682C13.1355 9.39361 11.75 7.00061 11.75 4.5H13.75Z" />
    </svg>
  );
}

export function StarIcon({ className = "" }: { className?: string }) {
  return <FaStar className={className} aria-hidden="true" />;
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return <LuCheck className={className} aria-hidden="true" />;
}

export function CrossIcon({ className = "" }: { className?: string }) {
  return <LuX className={className} aria-hidden="true" />;
}
