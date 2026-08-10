"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { useIsReducedMotion } from "@/lib/useReducedMotion";

export function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  const shouldReduceMotion = useIsReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const shouldReduceMotion = useIsReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component className={className} variants={fadeUp}>
      {children}
    </Component>
  );
}
