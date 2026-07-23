import type { Metadata } from "next";
import { MessageCircle, Phone, School, Users } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { crisisResources } from "@/content/resources";
import { getHelpFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Get Help",
  description:
    "Emergency resources, school services, and clear answers about what happens when you ask for help.",
};

const steps = [
  {
    title: "Pick someone you trust",
    description:
      "A school counselor, psychologist, nurse, teacher, coach, or family member. It doesn't have to be perfect — it just has to be someone you feel okay talking to.",
  },
  {
    title: "Say as little or as much as you want",
    description:
      "\"I haven't been doing okay\" is enough to start. You don't need the full story or the right words before reaching out.",
  },
  {
    title: "Let them guide the next step",
    description:
      "They'll help you figure out what kind of support makes sense — a follow-up conversation, a referral, or just knowing someone's there.",
  },
];

const counselorSteps = [
  {
    title: "It starts as a conversation",
    description:
      "No forms, no diagnosis, no pressure — just a conversation about what's going on and what would help.",
  },
  {
    title: "It's confidential",
    description:
      "What you share stays between you and the counselor or psychologist, except in situations involving safety.",
  },
  {
    title: "You decide what happens next",
    description:
      "That might mean a single conversation, ongoing check-ins, or a referral to an outside professional — together, you'll figure out what fits.",
  },
];

export default function GetHelpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Help"
        title="If you need support right now, you're in the right place."
        description="Whether it's urgent or something you've been carrying quietly for a while, here's exactly how to find support — at school, in our community, and in a crisis."
      />

      {/* Crisis resources */}
      <Section>
        <Reveal>
          <Eyebrow>In Crisis Right Now</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-navy md:text-4xl">
            These resources are free, confidential, and available right now.
          </h2>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crisisResources.items.map((item) => (
            <RevealItem key={item.name}>
              <div className="flex h-full flex-col rounded-3xl border border-sage-soft bg-sage-mist/50 p-6">
                <Phone className="h-5 w-5 text-sage" />
                <h3 className="mt-4 font-display text-lg text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
                <p className="mt-4 font-semibold text-navy">{item.contact}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* How to ask for help */}
      <Section className="border-y border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>How to Ask for Help</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-navy md:text-4xl">
            You don&apos;t need the right words. You just need to start.
          </h2>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <RevealItem key={step.title}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/70 p-7">
                <span className="font-display text-3xl text-blue">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-xl text-navy">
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

      {/* School resources */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>At School</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy md:text-4xl">
              Support available right in our building.
            </h2>
            <div className="mt-6 space-y-5">
              <div className="flex gap-4">
                <Users className="mt-1 h-5 w-5 shrink-0 text-blue" />
                <p className="text-ink-soft">
                  <strong className="text-navy">School counselors</strong> —
                  for academic stress, family conflict, relationships, or just
                  needing someone to talk to.
                </p>
              </div>
              <div className="flex gap-4">
                <School className="mt-1 h-5 w-5 shrink-0 text-blue" />
                <p className="text-ink-soft">
                  <strong className="text-navy">School psychologists</strong>{" "}
                  — for ongoing emotional support, and help understanding what
                  additional support might be right for you.
                </p>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-blue" />
                <p className="text-ink-soft">
                  <strong className="text-navy">
                    Student Assistance Counselor (SAC)
                  </strong>{" "}
                  — confidential support specifically focused on mental
                  health and wellbeing.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>What Happens Next</Eyebrow>
            <h2 className="mt-4 font-display text-3xl text-navy md:text-4xl">
              What happens when you talk to a counselor.
            </h2>
            <div className="mt-6 space-y-6">
              {counselorSteps.map((step) => (
                <div key={step.title} className="border-l-2 border-sage pl-5">
                  <h3 className="font-display text-lg text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            Answers to what students ask us most.
          </h2>
        </Reveal>
        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={getHelpFaqs} />
        </div>
      </Section>

      <CtaBanner
        eyebrow="Not Ready to Talk to Someone Yet?"
        title="Start with our anonymous check-in instead."
        description="It's a private, low-pressure way to put into words what you're feeling — no names, no pressure."
        primary={{ label: "Anonymous Check-In", href: "/check-in" }}
      />
    </>
  );
}
