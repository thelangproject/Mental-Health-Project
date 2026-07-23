import type { Metadata } from "next";
import { HandHeart, Mic, PenLine, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { StatsRow, GoalStatsRow } from "@/components/sections/stats-row";
import { EventsCalendar } from "@/components/sections/events-calendar";
import { currentStats, yearOneGoals } from "@/content/stats";
import { upcomingEvents } from "@/content/events";

export const metadata: Metadata = {
  title: "Community Impact",
  description:
    "Volunteer opportunities, card-making drives, wellness fairs, and how the South Windsor Wellness Initiative is showing up for our community.",
};

const opportunities = [
  {
    icon: PenLine,
    title: "Card-making drives",
    description:
      "Write handwritten notes of encouragement for patients at local hospitals and residents at nursing homes. A small gesture that means a lot.",
  },
  {
    icon: Sparkles,
    title: "Mental Health Awareness Month",
    description:
      "Help plan and run schoolwide activities every May — hallway displays, daily resources, and a community wellness fair.",
  },
  {
    icon: Mic,
    title: "Guest speaker events",
    description:
      "Help organize and host conversations with mental health professionals for students and families.",
  },
  {
    icon: HandHeart,
    title: "General volunteering",
    description:
      "From setup at events to helping write resource content, there's a role for whatever time and skills you can offer.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community Impact"
        title="Small actions, done consistently, build a healthier school culture."
        description="From card-making drives to schoolwide wellness fairs, here's how students are already showing up — and how you can join in."
      />

      <Section>
        <Reveal>
          <Eyebrow>Where We Stand Today</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            Honest numbers, from a new initiative.
          </h2>
        </Reveal>
        <div className="mt-10">
          <StatsRow stats={currentStats} />
        </div>
      </Section>

      <Section className="border-y border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>Ways to Get Involved</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            Volunteer opportunities for every schedule.
          </h2>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2">
          {opportunities.map((item) => (
            <RevealItem key={item.title}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/70 p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-sage">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <Reveal>
          <Eyebrow>Upcoming Events</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            What&apos;s next on the calendar.
          </h2>
        </Reveal>
        <div className="mt-10">
          <EventsCalendar events={upcomingEvents} />
        </div>
      </Section>

      <Section className="border-t border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>Year One Goals</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            What we&apos;re working toward.
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            These are targets, not results yet — a clear, honest picture of
            what we hope this first year will look like.
          </p>
        </Reveal>
        <div className="mt-10">
          <GoalStatsRow goals={yearOneGoals} />
        </div>
      </Section>

      <CtaBanner
        title="Ready to make an impact?"
        description="Join a card-making drive, help plan an event, or bring your own idea — every bit of involvement helps."
        primary={{ label: "Join the Initiative", href: "/join" }}
      />
    </>
  );
}
