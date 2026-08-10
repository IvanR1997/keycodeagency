import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getProjectBySlug, projects, categoryLabels } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const meta = [
    { label: "Kategorija", value: categoryLabels[project.category] },
    project.client ? { label: "Klijent", value: project.client } : null,
    project.year ? { label: "Godina", value: project.year } : null,
    project.technologies?.length ? { label: "Tehnologije", value: project.technologies.join(", ") } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="pt-40 pb-24 sm:pt-48">
      <Container>
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Svi projekti
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {categoryLabels[project.category]}
            </span>
            <h1 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] text-foreground">
              {project.title}
            </h1>
          </div>
          {project.liveUrl && (
            <Button href={project.liveUrl} variant="primary" showArrow className="shrink-0">
              Posetite sajt
            </Button>
          )}
        </div>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-background-secondary">
          <Image
            src={project.coverImage}
            alt={`${project.title} — ${categoryLabels[project.category]}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          {meta.length > 0 && (
            <dl className="space-y-6">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{item.label}</dt>
                  <dd className="mt-1 font-medium text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="space-y-10">
            <p className="text-lg leading-relaxed text-foreground">{project.shortDescription}</p>

            {project.caseStudy?.overview && (
              <section>
                <h2 className="text-xl font-semibold text-foreground">Pregled</h2>
                <p className="mt-3 leading-relaxed text-muted">{project.caseStudy.overview}</p>
              </section>
            )}
            {project.caseStudy?.problem && (
              <section>
                <h2 className="text-xl font-semibold text-foreground">Problem</h2>
                <p className="mt-3 leading-relaxed text-muted">{project.caseStudy.problem}</p>
              </section>
            )}
            {project.caseStudy?.solution && (
              <section>
                <h2 className="text-xl font-semibold text-foreground">Rešenje</h2>
                <p className="mt-3 leading-relaxed text-muted">{project.caseStudy.solution}</p>
              </section>
            )}
            {project.caseStudy?.results && (
              <section>
                <h2 className="text-xl font-semibold text-foreground">Rezultati</h2>
                <p className="mt-3 leading-relaxed text-muted">{project.caseStudy.results}</p>
              </section>
            )}
          </div>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {project.gallery.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
                <Image src={src} alt={`${project.title} — screenshot`} fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </Container>
    </article>
  );
}
