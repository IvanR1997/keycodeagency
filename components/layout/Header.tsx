"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { navItems, heroContent } from "@/data/site";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";
import { MobileNav } from "./MobileNav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  function handleAnchorClick(e: React.MouseEvent, href: string) {
    if (scrollToHashIfOnPage(href, pathname)) e.preventDefault();
  }

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Only the homepage opens on a full-bleed dark hero — everywhere else the
  // page content starts light, so the header must never render in its
  // transparent/light-text state there, even at scrollY 0.
  const hasDarkHero = pathname === "/";
  const showTransparent = hasDarkHero && !scrolled;
  const isDarkText = !showTransparent;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          showTransparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border bg-background/85 backdrop-blur-md"
        }`}
      >
        <Container className="flex h-20 items-center justify-between">
          <Link
            href="/#pocetna"
            onClick={(e) => handleAnchorClick(e, "/#pocetna")}
            className="relative z-10 flex items-center gap-2"
            aria-label="Key Code Agency — početna"
          >
            <Image
              src={isDarkText ? "/images/logo/logo-full-dark.png" : "/images/logo/logo-full-light.png"}
              alt="Key Code Agency"
              width={168}
              height={42}
              priority
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Glavna navigacija">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isDarkText ? "text-foreground" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              href={heroContent.primaryCta.href}
              onClick={(e) => handleAnchorClick(e, heroContent.primaryCta.href)}
              variant="primary"
              className="px-5 py-2.5 text-sm"
            >
              {heroContent.primaryCta.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-md lg:hidden ${
              isDarkText ? "text-foreground" : "text-white"
            }`}
            aria-label="Otvori meni"
            aria-expanded={mobileOpen}
          >
            <motion.span className="relative block h-4 w-6">
              <span className="absolute left-0 top-0 h-[1.5px] w-full bg-current" />
              <span className="absolute left-0 top-[7px] h-[1.5px] w-full bg-current" />
              <span className="absolute left-0 top-[14px] h-[1.5px] w-full bg-current" />
            </motion.span>
          </button>
        </Container>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
