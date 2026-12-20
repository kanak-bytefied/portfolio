"use client";

/**
 * Reusable button in the DesignMonks CTA style, recolored to this site's
 * orange accent: 56px tall (44px for sm), 8px radius, darker stop at 25%
 * grading down, glass inset top edge, faint corner star, pointer-tracking
 * glow band, and the "merging" arrow. Styles live in globals.css
 * (.btn-dm* in the components layer), so Tailwind utilities passed via
 * className (text-white, w-full, mt-*, max-md:*, ...) still override.
 *
 * Renders a next/link <Link> for internal hrefs ("/..."), a plain <a> for
 * hashes/external/mailto hrefs, and a <button> when no href is given.
 */
import Link from "next/link";
import type {
  AriaAttributes,
  MouseEventHandler,
  PointerEvent as ReactPointerEvent,
  PointerEventHandler,
  ReactNode,
} from "react";
import { MergeArrowIcon } from "@/components/icons";

export type ButtonVariant = "primary" | "dark" | "light" | "ghost" | "text";
export type ButtonSize = "md" | "sm";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the merging arrow after the label. Default true. */
  arrow?: boolean;
  /** Extra classes for the arrow icon (e.g. "max-md:hidden"). */
  arrowClassName?: string;
  /** Show the faint corner star. Default true except for the text variant. */
  star?: boolean;
  className?: string;
  children?: ReactNode;
  id?: string;
  title?: string;
  tabIndex?: number;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  onPointerMove?: PointerEventHandler<HTMLElement>;
};

type AnchorProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  "aria-current"?: AriaAttributes["aria-current"];
};

type NativeButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-pressed"?: AriaAttributes["aria-pressed"];
};

export type ButtonProps = AnchorProps | NativeButtonProps;

const STAR_PATH =
  "M32 0L32.9939 28.2908L48 4.28719L34.7153 29.2847L59.7128 16L35.7092 31.0061L64 32L35.7092 32.9939L59.7128 48L34.7153 34.7153L48 59.7128L32.9939 35.7092L32 64L31.0061 35.7092L16 59.7128L29.2847 34.7153L4.28719 48L28.2908 32.9939L0 32L28.2908 31.0061L4.28719 16L29.2847 29.2847L16 4.28719L31.0061 28.2908L32 0Z";

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow = true,
    arrowClassName = "",
    star,
    className = "",
    children,
    onPointerMove,
  } = props;

  const showStar = (star ?? variant !== "text") && variant !== "text";
  const cls =
    variant === "text"
      ? `btn-dm-text ${className}`.trim()
      : `btn-dm btn-dm-${variant} btn-dm-${size} ${className}`.trim();

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--btn-x", `${e.clientX - r.left}px`);
    onPointerMove?.(e);
  };

  const arrowSize = variant === "text" || size === "sm" ? 20 : 24;
  const starPx = size === "sm" ? 28 : 37;

  const content = (
    <>
      {variant !== "text" && (
        <span className="btn-dm-glow" aria-hidden="true" />
      )}
      <span className="btn-dm-content">
        {children}
        {arrow && (
          <MergeArrowIcon
            size={arrowSize}
            className={`btn-dm-arrow ${arrowClassName}`.trim()}
          />
        )}
      </span>
      {showStar && (
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          width={starPx}
          height={starPx}
          className="btn-dm-star"
          fill="currentColor"
        >
          <path d={STAR_PATH} />
        </svg>
      )}
    </>
  );

  const shared = {
    id: props.id,
    title: props.title,
    tabIndex: props.tabIndex,
    "aria-label": props["aria-label"],
    onClick: props.onClick,
    onPointerMove: handlePointerMove,
  };

  if (props.href) {
    const anchorShared = {
      ...shared,
      "aria-current": props["aria-current"],
    };
    if (props.href.startsWith("/")) {
      return (
        <Link
          href={props.href}
          className={cls}
          target={props.target}
          rel={props.rel}
          {...anchorShared}
        >
          {content}
        </Link>
      );
    }
    return (
      <a
        href={props.href}
        className={cls}
        target={props.target}
        rel={props.rel}
        download={props.download}
        {...anchorShared}
      >
        {content}
      </a>
    );
  }

  const nativeProps = props as NativeButtonProps;
  return (
    <button
      type={nativeProps.type ?? "button"}
      className={cls}
      disabled={nativeProps.disabled}
      aria-pressed={nativeProps["aria-pressed"]}
      {...shared}
    >
      {content}
    </button>
  );
}
