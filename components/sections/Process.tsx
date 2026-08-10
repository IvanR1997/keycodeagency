"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { processSteps } from "@/data/site";
import { useIsReducedMotion } from "@/lib/useReducedMotion";

function ResearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 20l-4.8-4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 4l6 6-9.5 9.5L4 20l0.5-6.5L14 4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DevelopmentIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 8l-5 4 5 4M15 8l5 4-5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const icons = [ResearchIcon, DesignIcon, DevelopmentIcon];

export function Process() {
  const shouldReduceMotion = useIsReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 55%"] });
  const scaleX = useSpring(
    scrollYProgress,
    shouldReduceMotion ? { stiffness: 1000, damping: 100 } : { stiffness: 90, damping: 22, restDelta: 0.001 }
  );

  return (
    <section className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Proces rada" heading="Naš proces rada" align="center" className="mx-auto" />

        <div ref={trackRef} className="relative mt-24">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-border sm:block" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-px origin-left bg-primary sm:block"
            style={{ scaleX, width: "100%" }}
          />

          <Stagger className="grid gap-14 sm:grid-cols-3 sm:gap-10">
            {processSteps.map((step, index) => {
              const Icon = icons[index];
              return (
                <StaggerItem key={step.number} className="relative pt-2 sm:pt-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-primary ring-4 ring-background sm:block"
                  />
                  <span className="block select-none font-display text-[4rem] font-bold leading-none text-border sm:text-[5.5rem]">
                    {step.number}
                  </span>
                  <div className="-mt-2 flex items-center gap-2.5 sm:-mt-3">
                    <span className="text-primary">
                      <Icon />
                    </span>
                    <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
