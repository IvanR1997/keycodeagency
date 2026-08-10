import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Naši projekti",
  description:
    "Pogledajte selekciju web sajtova i digitalnih rešenja koje je Key Code Agency razvila za svoje klijente.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="pt-40 pb-24 sm:pt-48">
      <Container>
        <SectionHeading eyebrow="Portfolio" heading="Naši projekti" description="Selekcija web sajtova i digitalnih rešenja koje smo razvili za naše klijente." />
        <div className="mt-14">
          <ProjectGrid projects={projects} />
        </div>
      </Container>
    </div>
  );
}
