import { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  heading: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] ${
            dark ? "text-accent-soft-2" : "text-primary"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-accent-soft-2" : "bg-primary"}`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`balance text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.1] ${
          dark ? "text-dark-foreground" : "text-foreground"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p className={`mt-4 text-lg ${dark ? "text-dark-muted" : "text-muted"}`}>{description}</p>
      )}
    </Reveal>
  );
}
