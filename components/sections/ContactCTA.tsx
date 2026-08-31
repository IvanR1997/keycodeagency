"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactCta } from "@/data/site";
import { scrollToHashIfOnPage } from "@/lib/scrollToHash";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-dark py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: "linear-gradient(120deg, var(--accent-from), var(--accent-to))" }}
      />
      <Container className="relative z-10 text-center">
        <Reveal as="div" className="mx-auto max-w-3xl">
          <h2 className="balance text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.1] text-dark-foreground">
            {contactCta.heading}
          </h2>
          <div className="mt-10 flex justify-center">
            <Button
              href={contactCta.cta.href}
              onClick={(e) => {
                if (scrollToHashIfOnPage(contactCta.cta.href, "/")) e.preventDefault();
              }}
              variant="primary"
              showArrow
            >
              {contactCta.cta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
