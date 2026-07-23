import Link from "next/link";
import { ArrowRight, BookOpen, Megaphone, Users } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { StatsRow } from "@/components/sections/stats-row";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Card, Badge } from "@/components/ui/card";
import { ResourceIcon } from "@/components/ui/icon-map";
import { currentStats } from "@/content/stats";
import { resourceTopics } from "@/content/resources";
import { interviews } from "@/content/interviews";
import { studentStories } from "@/content/stories";

const pillars = [
  {
    icon: BookOpen,
    title: "Educate",
    description:
      "A growing library of student-friendly resources on stress, anxiety, sleep, and more — written to be useful, not just aware.",
  },
  {
    icon: Users,
    title: "Connect",
    description:
      "Direct lines to school psychologists, counselors, and mental health professionals, so students know exactly where to turn.",
  },
  {
    icon: Megaphone,
    title: "Empower",
    description:
      "A platform for student voices — from anonymous check-ins to research shared with school administration and the Board of Education.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "South Windsor Wellness Initiative",
  description:
    "A student-led initiative connecting South Windsor students with mental health resources, expert voices, and meaningful ways to support one another.",
  url: "https://www.swwellnessinitiative.org",
  areaServed: {
    "@type": "Place",
    name: "South Windsor, Connecticut",
  },
};

export default function HomePage() {
  const featuredTopics = resourceTopics.slice(0, 4);
  const featuredInterview = interviews[0];
  const featuredStory = studentStories[0];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />

      {/* Mission */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <Eyebrow>Our Mission</Eyebrow>
            <h2 className="mt-5 text-balance font-display text-3xl leading-tight text-navy md:text-4xl">
              Every student deserves to feel heard, supported, and empowered.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              The South Windsor Wellness Initiative is a student-led
              organization dedicated to improving mental health awareness,
              reducing stigma, and connecting students directly with experts,
              practical resources, and meaningful opportunities for advocacy.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-medium text-blue hover:text-navy"
            >
              Read our full story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <RevealGroup className="grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <RevealItem
                key={pillar.title}
                className={i === 2 ? "sm:col-span-2" : ""}
              >
                <div className="h-full rounded-3xl border border-blue-mist bg-cream/60 p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-sage">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {pillar.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Stats */}
      <Section className="border-y border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>Where We Stand Today</Eyebrow>
          <h2 className="mt-4 max-w-xl text-balance font-display text-3xl text-navy md:text-4xl">
            A new initiative, built with real care from day one.
          </h2>
        </Reveal>
        <div className="mt-10">
          <StatsRow stats={currentStats} />
        </div>
      </Section>

      {/* Resource preview */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>Resource Library</Eyebrow>
            <h2 className="mt-4 max-w-lg text-balance font-display text-3xl text-navy md:text-4xl">
              Practical support for what students are actually facing.
            </h2>
          </Reveal>
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 font-medium text-blue hover:text-navy"
          >
            View all resources
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTopics.map((topic) => (
            <RevealItem key={topic.slug}>
              <Link href={`/resources/${topic.slug}`}>
                <Card className="h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-mist text-blue">
                    <ResourceIcon name={topic.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-navy">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {topic.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Card>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Interview + story preview */}
      <Section className="border-t border-blue-mist bg-blue-mist/30">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <Card className="flex h-full flex-col justify-between bg-cream">
              <div>
                <Badge tone="blue">Expert Interview</Badge>
                <p className="mt-5 font-display text-2xl italic leading-snug text-navy">
                  “{featuredInterview.quote}”
                </p>
                <p className="mt-5 text-sm font-semibold text-ink">
                  {featuredInterview.name}
                </p>
                <p className="text-xs text-ink-soft">
                  {featuredInterview.title}, {featuredInterview.organization}
                </p>
              </div>
              <Link
                href={`/interviews/${featuredInterview.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-medium text-blue hover:text-navy"
              >
                Read the full interview
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="flex h-full flex-col justify-between bg-cream">
              <div>
                <Badge tone="sage">Student Story</Badge>
                <p className="mt-5 font-display text-2xl italic leading-snug text-navy">
                  “{featuredStory.title}”
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {featuredStory.story[0]}
                </p>
              </div>
              <Link
                href="/stories"
                className="mt-6 inline-flex items-center gap-2 font-medium text-blue hover:text-navy"
              >
                Read student stories
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          </Reveal>
        </div>
      </Section>

      <CtaBanner
        title="Your voice can help shape a healthier school community."
        description="Share how you're really doing through our anonymous check-in, or join the students building this initiative."
        primary={{ label: "Anonymous Check-In", href: "/check-in" }}
        secondary={{ label: "Join the Initiative", href: "/join" }}
      />
    </>
  );
}
