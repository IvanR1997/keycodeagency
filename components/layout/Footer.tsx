"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { navItems, siteConfig, footerContent } from "@/data/site";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";

export function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();

  function handleNavClick(e: React.MouseEvent, href: string) {
    if (scrollToHashIfOnPage(href, pathname)) e.preventDefault();
  }

  return (
    <footer className="relative overflow-hidden border-t border-dark-border bg-dark text-dark-foreground">
      <Container className="relative z-10 py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Image
              src="/images/logo/logo-full-light.png"
              alt="Key Code Agency"
              width={180}
              height={45}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-dark-muted">
              {footerContent.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-dark-muted">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-sm text-dark-foreground/85 transition-colors hover:text-accent-soft-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-dark-muted">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-dark-foreground/85 transition-colors hover:text-accent-soft-2"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-dark-foreground/85 transition-colors hover:text-accent-soft-2"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-border text-dark-foreground transition-colors hover:border-accent-soft-2 hover:text-accent-soft-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
                </svg>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-border text-dark-foreground transition-colors hover:border-accent-soft-2 hover:text-accent-soft-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M7.5 10.5v6M7.5 7.9v.01M11.5 16.5v-3.6c0-1.2.8-2.1 2-2.1s2 .9 2 2.1v3.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-dark-border pt-8 sm:flex-row">
          <p className="text-xs text-dark-muted">© {year} Key Code Agency. All rights reserved.</p>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-0.35em] select-none text-center font-display font-bold leading-none text-dark-foreground/[0.05]"
        style={{ fontSize: "clamp(4.5rem, 16vw, 13rem)" }}
      >
        KEY CODE
      </div>
    </footer>
  );
}
