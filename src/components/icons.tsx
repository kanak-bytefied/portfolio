import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { LuCheck, LuX } from "react-icons/lu";

export function ArrowIcon({ className = "" }: { className?: string }) {
  return <LuArrowRight className={className} aria-hidden="true" />;
}

export function ArrowUpRightIcon({ className = "" }: { className?: string }) {
  return <LuArrowUpRight className={className} aria-hidden="true" />;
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
