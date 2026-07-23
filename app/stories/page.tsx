import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { resourceTopics } from "@/content/resources";
import { studentStories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Student Stories",
  description:
    "Anonymous, hope-focused stories from South Windsor students about what they've faced and what they learned.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student Stories"
        title="Real experiences, shared anonymously, in the hope they help someone else."
        description="Every story here has had identifying details removed or changed. What's left is honest — the hard parts and the parts that gave people hope."
      />

      <Section>
        <Reveal>
          <div className="rounded-3xl border border-sage-soft bg-sage-mist/50 p-6 text-sm leading-relaxed text-ink-soft">
            <strong className="text-navy">A note on privacy:</strong> Stories
            are shared voluntarily and anonymously. Names, grades, and
            identifying details are removed or changed before publishing. If
            you&apos;d like to share your own story,{" "}
            <a href="/check-in" className="text-blue underline">
              you can do so anonymously here
            </a>
            .
          </div>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-8 md:grid-cols-2">
          {studentStories.map((story) => (
            <RevealItem key={story.id}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/60 p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                  {story.label}
                </span>
                <h2 className="mt-3 font-display text-2xl text-navy">
                  {story.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                  {story.story.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-blue-mist/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue">
                    What this taught us
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-navy">
                    {story.lesson}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {story.topics.map((slug) => {
                    const topic = resourceTopics.find((t) => t.slug === slug);
                    if (!topic) return null;
                    return (
                      <a key={slug} href={`/resources/${slug}`}>
                        <Badge tone="blue">{topic.title}</Badge>
                      </a>
                    );
                  })}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CtaBanner
        eyebrow="Your Story Matters Too"
        title="Have something you'd want another student to hear?"
        description="You can share your own experience anonymously — it might be exactly what someone else needs to read."
        primary={{ label: "Share Anonymously", href: "/check-in" }}
      />
    </>
  );
}
