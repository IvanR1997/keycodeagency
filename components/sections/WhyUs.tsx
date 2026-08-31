import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { SkillBar } from "@/components/ui/SkillBar";
import { whyUs } from "@/data/site";

export function WhyUs() {
  return (
    <section className="bg-background-secondary py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading eyebrow={whyUs.eyebrow} heading={whyUs.heading} />

            <Stagger className="mt-10 space-y-4">
              {whyUs.points.map((point) => (
                <StaggerItem key={point} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3 8.5l3.2 3.2L13 4.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-medium text-foreground">{point}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15} className="mt-10 flex items-center gap-4 rounded-lg border border-border bg-background p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 5c0 8.284 6.716 15 15 15l1-4-5-2-1.5 2A12.05 12.05 0 018.5 8.5L10.5 7l-2-5L4 5z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-sm text-muted">{whyUs.contactPrompt.label}</p>
                <a
                  href={`tel:${whyUs.contactPrompt.phoneDisplay.replace(/\s/g, "")}`}
                  className="font-display text-lg font-semibold text-foreground hover:text-primary"
                >
                  {whyUs.contactPrompt.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="rounded-2xl border border-border bg-background p-8 sm:p-10">
            <div className="space-y-7">
              {whyUs.skills.map((skill) => (
                <SkillBar key={skill.label} label={skill.label} value={skill.value} />
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
