"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import type { Project } from "@/data/projects";
import { categoryLabels } from "@/data/projects";
import { imageReveal, viewportOnce } from "@/lib/motion";
import { useIsReducedMotion } from "@/lib/useReducedMotion";

const staticReveal: Variants = {
  hidden: { opacity: 1, scale: 1 },
  visible: { opacity: 1, scale: 1 },
};

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const shouldReduceMotion = useIsReducedMotion();
  const href = `/projects/${project.slug}`;
  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.coverImage];
  const hasGallery = images.length > 1;

  function goTo(e: MouseEvent, next: number) {
    e.preventDefault();
    e.stopPropagation();
    setGalleryIndex((next + images.length) % images.length);
  }

  return (
    <Link
      href={href}
      className="group relative block"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseLeave={() => setHoverPos(null)}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={shouldReduceMotion ? staticReveal : imageReveal}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-background-secondary shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-16px_rgba(81,8,126,0.35)]"
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={galleryIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[galleryIndex]}
              alt={`${project.title} — ${categoryLabels[project.category]}`}
              fill
              priority={priority && galleryIndex === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.09]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-dark/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-dark/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-md">
          {categoryLabels[project.category]}
        </span>

        {hasGallery && (
          <>
            <button
              type="button"
              aria-label="Prethodna slika"
              onClick={(e) => goTo(e, galleryIndex - 1)}
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-dark/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 hover:bg-dark/80 group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Sledeća slika"
              onClick={(e) => goTo(e, galleryIndex + 1)}
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-dark/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 hover:bg-dark/80 group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Prikaži sliku ${i + 1}`}
                  onClick={(e) => goTo(e, i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === galleryIndex ? "w-5 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <AnimatePresence>
          {hoverPos && (
            <motion.div
              className="pointer-events-none absolute z-10 hidden h-16 w-16 items-center justify-center rounded-full bg-white text-[11px] font-semibold uppercase tracking-wide text-foreground shadow-lg md:flex"
              style={{ left: hoverPos.x, top: hoverPos.y, translateX: "-50%", translateY: "-50%" }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              View
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          {project.year && (
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{project.year}</span>
          )}
          <h3 className="mt-1 text-2xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{project.shortDescription}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 12L12 4M6 4h6v6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
