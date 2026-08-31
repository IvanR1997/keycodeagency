import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { siteConfig, contactSectionContent } from "@/data/site";

const contactLinks = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 6.5l8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Telefon",
    value: siteConfig.phoneDisplay,
    href: `tel:${siteConfig.phone}`,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 5c0 8.284 6.716 15 15 15l1-4-5-2-1.5 2A12.05 12.05 0 018.5 8.5L10.5 7l-2-5L4 5z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    value: "@keycodeagency",
    href: siteConfig.social.instagram,
    external: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "Key Code Agency",
    href: siteConfig.social.linkedin,
    external: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7.5 10.5v6M7.5 7.9v.01M11.5 16.5v-3.6c0-1.2.8-2.1 2-2.1s2 .9 2 2.1v3.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function ContactSection() {
  return (
    <section id="kontakt" className="bg-background-secondary py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <h2 className="text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.1] text-foreground">
              {contactSectionContent.heading}
            </h2>

            <ul className="mt-10 space-y-4">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {link.icon}
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wide text-muted">{link.label}</span>
                      <span className="block font-medium text-foreground transition-colors group-hover:text-primary">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1} className="rounded-2xl border border-border bg-background p-6 sm:p-10">
            <h3 className="text-lg font-semibold text-foreground">{contactSectionContent.formHeading}</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
