import type { Metadata } from "next";
import { ClipboardList, FileSearch, Presentation } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import {
  ChartLegend,
  SupportPreferenceChart,
  TopicInterestChart,
} from "@/components/sections/research-charts";
import { Badge } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Research & Advocacy",
  description:
    "How the South Windsor Wellness Initiative turns anonymous student input into research and recommendations for school leadership.",
};

const process = [
  {
    icon: ClipboardList,
    title: "Collect",
    description:
      "Anonymous, schoolwide surveys and ongoing check-ins give every student a way to share what they're experiencing, without exposure.",
  },
  {
    icon: FileSearch,
    title: "Analyze",
    description:
      "Responses are reviewed alongside our partner mental health professionals to identify genuine patterns — not just loud opinions.",
  },
  {
    icon: Presentation,
    title: "Present",
    description:
      "Findings are turned into clear, actionable recommendations and shared with school administration and the Board of Education.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & Advocacy"
        title="Turning student voices into findings school leadership can act on."
        description="Our goal is to make student experience visible — through anonymous data, careful analysis, and recommendations presented directly to the people who can act on them."
      />

      <Section>
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {process.map((step) => (
            <RevealItem key={step.title}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/70 p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-mist text-blue">
                  <step.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section className="border-y border-blue-mist bg-blue-mist/30">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>Preview</Eyebrow>
            <Badge tone="sand">Illustrative sample data</Badge>
          </div>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-navy md:text-4xl">
            This is how findings will be presented.
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Our first schoolwide anonymous survey hasn&apos;t launched yet —
            the charts below use sample data to preview the format our real
            findings will take once it does. When results are in, this page
            will be updated with our actual, published data.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-blue-mist bg-cream/70 p-7">
            <h3 className="font-display text-lg text-navy">
              Sample: topics students want to see covered
            </h3>
            <p className="mt-1 text-xs text-ink-soft">
              Illustrative data, percentage of respondents expressing interest
            </p>
            <div className="mt-4">
              <TopicInterestChart />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-blue-mist bg-cream/70 p-7">
            <h3 className="font-display text-lg text-navy">
              Sample: preferred type of support
            </h3>
            <p className="mt-1 text-xs text-ink-soft">
              Illustrative data, share of respondents by preference
            </p>
            <div className="mt-4">
              <SupportPreferenceChart />
              <ChartLegend />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our Approach</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy md:text-4xl">
              Credible research starts with careful methods.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Every survey we run will be voluntary and anonymous, reviewed
                by our partner mental health professionals before it goes out,
                and designed to avoid leading or stigmatizing language.
              </p>
              <p>
                We&apos;ll report both what students told us and the limits of
                what a student-run survey can measure — because credibility
                matters more to us than a dramatic headline.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>What Happens With Findings</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy md:text-4xl">
              From data to real recommendations.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Once we have real results, we&apos;ll summarize them into a
                clear report: what students are experiencing, where current
                support is working, and where there are gaps.
              </p>
              <p>
                That report will be shared with South Windsor school
                administration and, ultimately, presented to the Board of
                Education — with the goal of turning student input into
                concrete action.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBanner
        eyebrow="Add Your Voice"
        title="Our research is only as good as the input we get."
        description="Share how you're doing through our anonymous check-in — it directly shapes what we bring to school leadership."
        primary={{ label: "Anonymous Check-In", href: "/check-in" }}
      />
    </>
  );
}
