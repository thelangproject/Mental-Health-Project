import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the South Windsor Wellness Initiative team.",
};

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you."
        description="Questions, ideas, partnership inquiries, or just want to say hello — reach out any time."
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Reveal>
              <Eyebrow>Reach Us Directly</Eyebrow>
              <h2 className="mt-4 font-display text-2xl text-navy">
                Contact details
              </h2>
              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-ink-soft transition hover:text-navy"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-mist text-blue">
                    <Mail className="h-4 w-4" />
                  </span>
                  {site.email}
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink-soft transition hover:text-navy"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-mist text-blue">
                    <InstagramGlyph />
                  </span>
                  @swwellnessinitiative
                </a>
              </div>

              <div className="mt-12 rounded-3xl border border-blue-mist bg-cream/60 p-6">
                <h3 className="font-display text-lg text-navy">
                  Join our newsletter
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Occasional updates on new resources, interviews, and
                  events. No spam, ever.
                </p>
                <div className="mt-4">
                  <NewsletterForm />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-blue-mist bg-cream/70 p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
