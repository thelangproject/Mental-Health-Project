import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Video } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { interviews } from "@/content/interviews";

export const metadata: Metadata = {
  title: "Expert Interviews",
  description:
    "Conversations with school psychologists, counselors, and mental health professionals, in their own words.",
};

export default function InterviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Expert Interviews"
        title="In their own words: the professionals supporting our students."
        description="We sit down with school psychologists, counselors, and mental health professionals to make their expertise more accessible — and to show what actually happens when a student reaches out."
      >
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-soft/50 bg-cream/70 px-4 py-2 text-xs text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          These founding conversations establish our interview format. More
          are launching this year — including our first video interviews.
        </div>
      </PageHeader>

      <Section>
        <RevealGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {interviews.map((interview) => (
            <RevealItem key={interview.slug}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy font-display text-lg italic text-cream">
                    {interview.initials}
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-navy">
                      {interview.name}
                    </h3>
                    <p className="text-xs text-ink-soft">
                      {interview.title}
                    </p>
                    <p className="text-xs text-ink-soft">
                      {interview.organization}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                  {interview.summary}
                </p>
                <p className="mt-4 font-display text-lg italic leading-snug text-navy">
                  “{interview.quote}”
                </p>
                <Link
                  href={`/interviews/${interview.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy"
                >
                  Read full interview
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </RevealItem>
          ))}

          <RevealItem>
            <div className="flex h-full flex-col items-start justify-center rounded-3xl border border-dashed border-blue-soft/60 bg-blue-mist/30 p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-blue">
                <Video className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl text-navy">
                Video interviews, coming soon
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                We&apos;re building out video conversations with more school
                psychologists, counselors, and community professionals.
              </p>
              <Badge tone="sand" className="mt-4">
                In development
              </Badge>
            </div>
          </RevealItem>
        </RevealGroup>
      </Section>

      <CtaBanner
        eyebrow="Have a Suggestion?"
        title="Know a professional we should talk to?"
        description="If there's a school psychologist, counselor, or mental health professional whose perspective would help students, let us know."
        primary={{ label: "Suggest an Interview", href: "/join" }}
      />
    </>
  );
}
