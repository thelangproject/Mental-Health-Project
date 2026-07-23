import type { Metadata } from "next";
import { HandHeart, Lightbulb, Mic2, Building2 } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { Section, Eyebrow, Container } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { JoinForm } from "@/components/sections/join-form";

export const metadata: Metadata = {
  title: "Join the Initiative",
  description:
    "Ways South Windsor students, professionals, and community partners can get involved with the Wellness Initiative.",
};

const ways = [
  {
    icon: HandHeart,
    title: "Become a volunteer",
    description:
      "Help run events, staff card-making drives, or support the initiative behind the scenes.",
  },
  {
    icon: Lightbulb,
    title: "Suggest an idea",
    description:
      "Have a resource topic, event, or improvement in mind? We build this initiative around student input.",
  },
  {
    icon: Building2,
    title: "Partner with us",
    description:
      "Represent a local practice, hospital, or community organization interested in supporting student mental health?",
  },
  {
    icon: Mic2,
    title: "Recommend a professional",
    description:
      "Know a school psychologist, counselor, or mental health professional we should feature in an interview?",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join the Initiative"
        title="This only works because students show up."
        description="Whether you have an hour, an idea, or a professional connection, there's a place for you here."
      />

      <Section>
        <RevealGroup className="grid gap-6 sm:grid-cols-2">
          {ways.map((way) => (
            <RevealItem key={way.title}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/70 p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-sage">
                  <way.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy">
                  {way.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {way.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section className="border-t border-blue-mist bg-blue-mist/30">
        <Container className="max-w-2xl">
          <Reveal>
            <Eyebrow>Get Started</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy md:text-4xl">
              Tell us how you&apos;d like to help.
            </h2>
          </Reveal>
          <div className="mt-10">
            <JoinForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
