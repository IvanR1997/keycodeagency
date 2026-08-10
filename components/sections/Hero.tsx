"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroContent } from "@/data/site";
import { useIsReducedMotion } from "@/lib/useReducedMotion";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useIsReducedMotion();
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const glowX = useSpring(mvX, { stiffness: 40, damping: 20 });
  const glowY = useSpring(mvY, { stiffness: 40, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (shouldReduceMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mvX.set(((e.clientX - rect.left) / rect.width - 0.5) * 70);
    mvY.set(((e.clientY - rect.top) / rect.height - 0.5) * 70);
  }

  return (
    <section
      id="pocetna"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100vh] items-center overflow-hidden bg-dark pt-28 pb-20"
    >
      {/* Ambient glow layers — breathe continuously, drift with the cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[42rem] w-[42rem] rounded-full opacity-40 blur-[110px]"
        style={{
          background: "radial-gradient(circle, var(--accent-to), transparent 70%)",
          x: glowX,
          y: glowY,
        }}
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-[-8rem] h-[34rem] w-[34rem] rounded-full opacity-30 blur-[110px]"
        style={{
          background: "radial-gradient(circle, var(--accent-soft), transparent 70%)",
          x: glowX,
          y: glowY,
        }}
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.22, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Grid overlay */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%)",
        }}
        animate={shouldReduceMotion ? { opacity: 0.07 } : { opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="bg-noise pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Floating code-motif chips */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[22%] hidden rounded-lg border border-dark-border bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-accent-soft-2/80 backdrop-blur-sm lg:block"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: shouldReduceMotion ? 0 : [0, -18, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.6 },
          y: shouldReduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {"<KeyCodeAgency />"}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] bottom-[18%] hidden rounded-lg border border-dark-border bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-accent-soft-2/80 backdrop-blur-sm lg:block"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: shouldReduceMotion ? 0 : [0, 18, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.8 },
          y: shouldReduceMotion ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {"build --production"}
      </motion.div>

      <Container className="relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-dark-border bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-dark-muted"
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent-soft-2"
            animate={shouldReduceMotion ? undefined : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {heroContent.eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="balance max-w-4xl text-[clamp(2.5rem,6.2vw,5.25rem)] font-semibold leading-[1.04] text-dark-foreground"
        >
          {heroContent.heading}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button
            href={heroContent.primaryCta.href}
            onClick={(e) => {
              if (scrollToHashIfOnPage(heroContent.primaryCta.href, "/")) e.preventDefault();
            }}
            variant="primary"
            showArrow
          >
            {heroContent.primaryCta.label}
          </Button>
          <Button href={heroContent.secondaryCta.href} variant="secondaryDark">
            {heroContent.secondaryCta.label}
          </Button>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <motion.div
          animate={{ y: shouldReduceMotion ? 0 : [0, 10, 0] }}
          transition={
            shouldReduceMotion ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
          className="flex h-9 w-6 items-start justify-center rounded-full border border-dark-border p-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-dark-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
