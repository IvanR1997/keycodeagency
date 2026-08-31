"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { navItems, heroContent, siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  function handleNavClick(e: React.MouseEvent, href: string) {
    if (scrollToHashIfOnPage(href, pathname)) e.preventDefault();
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Meni"
          className="fixed inset-0 z-[60] flex flex-col bg-dark px-6 pt-6 pb-10 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between">
            <Image
              src="/images/logo/logo-full-light.png"
              alt="Key Code Agency"
              width={150}
              height={38}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Zatvori meni"
              className="flex h-10 w-10 items-center justify-center text-dark-foreground"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path
                  d="M4 4l14 14M18 4L4 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mt-16 flex flex-1 flex-col gap-2" aria-label="Mobilna navigacija">
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block border-b border-dark-border py-4 font-display text-3xl font-semibold text-dark-foreground transition-colors hover:text-accent-soft-2"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <Button
              href={heroContent.primaryCta.href}
              onClick={(e) => handleNavClick(e, heroContent.primaryCta.href)}
              className="w-full"
            >
              {heroContent.primaryCta.label}
            </Button>
            <a href={`mailto:${siteConfig.email}`} className="text-center text-sm text-dark-muted">
              {siteConfig.email}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
