import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { ResourceIcon } from "@/components/ui/icon-map";
import { CtaBanner } from "@/components/sections/cta-banner";
import { crisisResources, resourceTopics } from "@/content/resources";

export function generateStaticParams() {
  return resourceTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = resourceTopics.find((t) => t.slug === slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.tagline,
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = resourceTopics.find((t) => t.slug === slug);
  if (!topic) notFound();

  const otherTopics = resourceTopics.filter((t) => t.slug !== slug).slice(0, 3);

  return (
    <>
      <div className="relative overflow-hidden border-b border-blue-mist bg-gradient-to-b from-blue-mist/50 to-cream">
        <Container className="relative py-16 md:py-24">
          <Reveal>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue hover:text-navy"
            >
              ← All resources
            </Link>
            <div className="mt-6 flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-blue shadow-sm">
                <ResourceIcon name={topic.icon} className="h-6 w-6" />
              </span>
              <div>
                <Eyebrow>Resource Library</Eyebrow>
                <h1 className="mt-1 font-display text-4xl text-navy md:text-5xl">
                  {topic.title}
                </h1>
              </div>
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {topic.tagline}
            </p>
          </Reveal>
        </Container>
      </div>

      <Container className="py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <article>
            <Reveal>
              <h2 className="font-display text-2xl text-navy">Overview</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
                {topic.overview.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-12 font-display text-2xl text-navy">
                Practical tips
              </h2>
              <ul className="mt-5 space-y-4">
                {topic.tips.map((tip) => (
                  <li key={tip} className="flex gap-3 text-ink-soft">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-12 font-display text-2xl text-navy">
                From our library
              </h2>
              <div className="mt-5 space-y-5">
                {topic.library.map((piece) => (
                  <div
                    key={piece.title}
                    className="rounded-3xl border border-blue-mist bg-cream/60 p-6"
                  >
                    <h3 className="font-display text-lg text-navy">
                      {piece.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {piece.excerpt}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </article>

          <aside className="space-y-6">
            <Reveal delay={0.05}>
              <Card className="bg-cream">
                <h3 className="font-display text-lg text-navy">
                  Trusted websites
                </h3>
                <ul className="mt-4 space-y-4">
                  {topic.trustedSites.map((site) => (
                    <li key={site.url}>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:text-navy"
                      >
                        {site.name}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                        {site.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="bg-cream">
                <h3 className="font-display text-lg text-navy">
                  School resources
                </h3>
                <ul className="mt-4 space-y-3">
                  {topic.schoolResources.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/get-help"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:text-navy"
                >
                  More on getting help
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-3xl border border-sage-soft bg-sage-mist/60 p-6">
                <div className="flex items-center gap-2 text-sage">
                  <ShieldAlert className="h-5 w-5" />
                  <h3 className="font-display text-lg text-navy">
                    In crisis?
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {crisisResources.note}
                </p>
              </div>
            </Reveal>
          </aside>
        </div>

        {otherTopics.length > 0 && (
          <div className="mt-20 border-t border-blue-mist pt-14">
            <h2 className="font-display text-2xl text-navy">
              Explore related topics
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {otherTopics.map((t) => (
                <Link key={t.slug} href={`/resources/${t.slug}`}>
                  <Card className="h-full">
                    <Badge tone="blue">
                      <ResourceIcon name={t.icon} className="mr-1.5 h-3.5 w-3.5" />
                      {t.title}
                    </Badge>
                    <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                      {t.tagline}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>

      <CtaBanner
        eyebrow="Keep Going"
        title="Have something on your mind right now?"
        description="Our anonymous check-in takes less than two minutes and can help you figure out what kind of support might help."
        primary={{ label: "Anonymous Check-In", href: "/check-in" }}
        secondary={{ label: "Talk to Someone Today", href: "/get-help" }}
      />
    </>
  );
}
