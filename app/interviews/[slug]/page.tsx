import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { interviews } from "@/content/interviews";

export function generateStaticParams() {
  return interviews.map((interview) => ({ slug: interview.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const interview = interviews.find((i) => i.slug === slug);
  if (!interview) return {};
  return {
    title: interview.name,
    description: interview.summary,
  };
}

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = interviews.find((i) => i.slug === slug);
  if (!interview) notFound();

  return (
    <>
      <div className="relative overflow-hidden border-b border-blue-mist bg-gradient-to-b from-blue-mist/50 to-cream">
        <Container className="relative py-16 md:py-24">
          <Reveal>
            <Link
              href="/interviews"
              className="inline-flex items-center gap-2 text-sm font-medium text-blue hover:text-navy"
            >
              ← All interviews
            </Link>
            <div className="mt-6 flex items-center gap-5">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy font-display text-xl italic text-cream">
                {interview.initials}
              </span>
              <div>
                <Eyebrow>Expert Interview · {interview.date}</Eyebrow>
                <h1 className="mt-1 font-display text-3xl text-navy md:text-4xl">
                  {interview.name}
                </h1>
                <p className="mt-1 text-sm text-ink-soft">
                  {interview.title} · {interview.organization}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      <Container className="py-16 md:py-20">
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <blockquote className="border-l-2 border-sage pl-6 font-display text-2xl italic leading-snug text-navy md:text-3xl">
              “{interview.quote}”
            </blockquote>
          </Reveal>

          <div className="mt-14 space-y-10">
            {interview.questions.map((qa, i) => (
              <Reveal key={qa.q} delay={i * 0.05}>
                <h2 className="font-display text-xl text-navy md:text-2xl">
                  {qa.q}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                  {qa.a}
                </p>
              </Reveal>
            ))}
          </div>
        </article>
      </Container>

      <CtaBanner
        eyebrow="Continue Exploring"
        title="More conversations, and more ways to get support."
        description="Browse our full library of expert interviews, or find a resource for what's on your mind right now."
        primary={{ label: "All Interviews", href: "/interviews" }}
        secondary={{ label: "Resource Library", href: "/resources" }}
      />
    </>
  );
}
