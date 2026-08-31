import Link from "next/link";
import { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "secondaryDark" | "text";

const base =
  "relative inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "overflow-hidden rounded-md bg-primary text-white px-6 py-3.5 hover:bg-primary-hover hover:-translate-y-1 hover:scale-[1.02] active:translate-y-0 active:scale-100 shadow-[0_8px_24px_-8px_rgba(81,8,126,0.55)] hover:shadow-[0_14px_32px_-8px_rgba(81,8,126,0.65)]",
  secondary:
    "rounded-md border border-border bg-transparent text-foreground px-6 py-3.5 hover:border-primary hover:text-primary hover:-translate-y-1 hover:bg-primary/5",
  secondaryDark:
    "rounded-md border border-dark-border bg-transparent text-dark-foreground px-6 py-3.5 hover:border-accent-soft-2 hover:text-accent-soft-2 hover:-translate-y-1 hover:bg-white/5",
  text: "text-foreground gap-1.5 hover:gap-2.5 hover:text-primary",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  showArrow?: boolean;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, variant = "primary", className = "", showArrow, ...rest } = props;
  const classes = `group ${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      {variant === "primary" && <Shine />}
      <span className="relative z-10">{children}</span>
      {showArrow && <Arrow />}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    const isExternal = href.startsWith("http");
    return (
      <Link
        href={href}
        target={target ?? (isExternal ? "_blank" : undefined)}
        rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
        onClick={onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
