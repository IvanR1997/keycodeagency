"use client";

import { motion } from "framer-motion";
import { projectCategoryFilters } from "@/data/projects";

export function ProjectFilter({
  active,
  onChange,
}: {
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Filter projekata">
      {projectCategoryFilters.map((filter) => {
        const isActive = filter.value === active;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            aria-pressed={isActive}
            className={`relative overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors duration-300 hover:-translate-y-0.5 ${
              isActive ? "border-primary text-white" : "border-border text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
