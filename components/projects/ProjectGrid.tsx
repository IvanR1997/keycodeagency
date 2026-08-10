"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectFilter } from "./ProjectFilter";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/data/projects";
import { useIsReducedMotion } from "@/lib/useReducedMotion";

export function ProjectGrid({
  projects,
  featuredFirst = false,
  emptyMessage = "Trenutno nema projekata u ovoj kategoriji.",
}: {
  projects: Project[];
  featuredFirst?: boolean;
  emptyMessage?: string;
}) {
  const [active, setActive] = useState("all");
  const shouldReduceMotion = useIsReducedMotion();

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [active, projects]
  );

  return (
    <div>
      <ProjectFilter active={active} onChange={setActive} />

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted">{emptyMessage}</p>
      ) : (
        <motion.div layout={!shouldReduceMotion} className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.slug}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={featuredFirst && index === 0 && active === "all" ? "md:col-span-2" : ""}
              >
                <ProjectCard project={project} priority={index === 0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
