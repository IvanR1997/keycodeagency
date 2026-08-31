import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 6);

  return (
    <section id="nasiprojekti" className="bg-background py-24 sm:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Portfolio" heading="Neki od naših projekata" />
          <Button href="/projects" variant="text" showArrow className="shrink-0">
            Pogledaj sve projekte
          </Button>
        </div>

        <div className="mt-10">
          <ProjectGrid
            projects={featured}
            featuredFirst
            emptyMessage="Ova kategorija stiže u portfolio uskoro — javi se za detalje."
          />
        </div>
      </Container>
    </section>
  );
}
