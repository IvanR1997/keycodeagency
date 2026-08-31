"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { services } from "@/data/site";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";

export function Services() {
  const pathname = usePathname();

  function handleClick(e: React.MouseEvent) {
    if (scrollToHashIfOnPage("/#kontakt", pathname)) e.preventDefault();
  }

  return (
    <section id="usluge" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading heading={services.eyebrow} />

        <Stagger className="mt-14 grid overflow-hidden rounded-2xl border border-border sm:grid-cols-3">
          {services.categories.map((category, index) => (
            <StaggerItem key={category.title} className="h-full">
              <Link
                href="/#kontakt"
                onClick={handleClick}
                className={`group relative flex h-full flex-col p-8 transition-colors duration-300 hover:bg-primary/5 sm:p-10 ${
                  index % 2 === 1 ? "bg-background-secondary" : "bg-background"
                } ${index > 0 ? "border-t border-border sm:border-t-0 sm:border-l" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-4 select-none font-display text-6xl font-bold text-border/70 transition-colors duration-300 group-hover:text-primary/20 sm:text-7xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="relative text-2xl font-semibold text-foreground">{category.title}</h3>

                <ul className="relative mt-6 flex-1 space-y-3">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-muted">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>

                <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-300 group-hover:text-primary">
                  Saznaj više
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
