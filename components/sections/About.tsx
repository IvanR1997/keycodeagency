import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { StatCounter } from "@/components/ui/StatCounter";
import { aboutContent } from "@/data/site";

export function About() {
  return (
    <section id="onama" className="relative overflow-hidden bg-dark py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--accent-to), transparent 70%)" }}
      />
      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-accent-soft-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-soft-2" />
              {aboutContent.eyebrow}
            </span>
            <Reveal as="div">
              <h2 className="balance text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.1] text-dark-foreground">
                {aboutContent.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-6 text-lg font-medium text-dark-foreground/90">
              {aboutContent.lead}
            </Reveal>
            <Reveal delay={0.2} className="mt-4 text-base leading-relaxed text-dark-muted">
              {aboutContent.body}
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-2 gap-8 border-t border-dark-border pt-10 lg:border-t-0 lg:border-l lg:pl-16 lg:pt-0">
            {aboutContent.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} dark />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
