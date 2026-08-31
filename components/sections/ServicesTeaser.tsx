import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { quickServices } from "@/data/site";

function WebsiteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5h18" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="6" cy="6.25" r="0.75" fill="currentColor" />
    </svg>
  );
}

function MaintenanceIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.7 6.3a3 3 0 10-4.24 4.24L4 17l3 3 6.46-6.46a3 3 0 104.24-4.24l-3-3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShopIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 9l1-4h12l1 4M5 9h14v10a1 1 0 01-1 1H6a1 1 0 01-1-1V9z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 12a3 3 0 006 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 11v2a2 2 0 002 2h1l3.5 4v-6M9.5 15H10a9 9 0 007-3V9a9 9 0 00-7-3h-.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 11v2M20 9v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const icons = [WebsiteIcon, MaintenanceIcon, ShopIcon, MarketingIcon];

export function ServicesTeaser() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <Container>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickServices.map((service, index) => {
            const Icon = icons[index];
            return (
              <StaggerItem
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background-secondary p-7 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-[0_24px_48px_-20px_rgba(81,8,126,0.35)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ background: "radial-gradient(circle, var(--accent-to), transparent 70%)" }}
                />

                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon />
                  </span>
                  <span className="font-display text-sm font-semibold text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>

                <span
                  aria-hidden="true"
                  className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12L12 4M6 4h6v6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
