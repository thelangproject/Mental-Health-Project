import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section, Eyebrow } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { timeline } from "@/content/timeline";
import { aboutFaqs } from "@/content/faqs";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn why South Windsor students founded the Wellness Initiative, the challenges that inspired it, and our long-term vision for a healthier school community.",
};

const challenges = [
  {
    title: "Stigma still keeps students quiet",
    description:
      "Many students told us they'd rather struggle silently than risk being seen as 'dramatic' or 'weak' for asking for help.",
  },
  {
    title: "Resources exist, but they're hard to find",
    description:
      "Counselors, psychologists, and hotlines are available — but most students don't know how to access them, or what happens if they do.",
  },
  {
    title: "Pressure is coming from every direction",
    description:
      "Grades, college, extracurriculars, social media, and family expectations often collide at once, with little guidance on how to cope.",
  },
  {
    title: "Student voices rarely reach decision-makers",
    description:
      "The people best positioned to describe what students need — students themselves — are rarely the ones in the room when policy gets made.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A student-led response to a challenge students know best."
        description="The South Windsor Wellness Initiative exists because students noticed a gap — between the support that's available and the support students actually know how to reach — and decided to help close it."
      />

      {/* Who we are / why */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
              Students, working alongside the professionals who support us.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                We&apos;re a group of South Windsor students who kept having
                the same conversation with friends: mental health matters, but
                nobody had taught us what to actually do about it. So we
                decided to build something ourselves.
              </p>
              <p>
                The South Windsor Wellness Initiative connects students with
                trustworthy information, with the professionals already
                working in our school, and with each other — through
                resources, interviews, anonymous check-ins, and community
                action.
              </p>
              <p>
                We work in partnership with school psychologists, counselors,
                and community mental health professionals, who help make sure
                everything we publish is accurate, responsible, and genuinely
                useful.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>Why Student Voices Matter</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
              We&apos;re the ones living it.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Adults who work with students — counselors, psychologists,
                teachers — bring expertise we deeply rely on. But there&apos;s
                a layer only students can see: what it actually feels like to
                sit through a stressful week, what language feels natural to
                use, and what would genuinely make a difference.
              </p>
              <p>
                That&apos;s why this initiative is student-led. We&apos;re not
                trying to replace professional expertise — we&apos;re trying
                to make sure the student perspective has a real, organized
                voice in how our school approaches mental health.
              </p>
              <p>
                Eventually, that means turning what we hear from students into
                findings and recommendations we can bring directly to school
                administration and the South Windsor Board of Education.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Challenges */}
      <Section className="border-y border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>The Challenges We See</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            What students told us, over and over again.
          </h2>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2">
          {challenges.map((item) => (
            <RevealItem key={item.title}>
              <div className="h-full rounded-3xl border border-blue-mist bg-cream/70 p-7">
                <h3 className="font-display text-xl text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Timeline */}
      <Section>
        <Reveal>
          <Eyebrow>Our Long-Term Vision</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-3xl text-navy md:text-4xl">
            Where we&apos;re headed, one phase at a time.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            This initiative is designed to grow — from resources and
            conversations today, toward research and advocacy that can
            genuinely shape how our school supports student wellbeing.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div
            className="absolute left-[15px] top-2 bottom-2 hidden w-px bg-blue-mist sm:block"
            aria-hidden="true"
          />
          <RevealGroup className="space-y-8">
            {timeline.map((item) => (
              <RevealItem key={item.phase}>
                <div className="relative flex gap-6 sm:pl-0">
                  <div className="hidden shrink-0 sm:block">
                    <span
                      className={cn(
                        "relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-full border-2",
                        item.status === "In Progress"
                          ? "border-sage bg-sage-mist"
                          : "border-blue-mist bg-cream",
                      )}
                    >
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          item.status === "In Progress" ? "bg-sage" : "bg-blue-soft",
                        )}
                      />
                    </span>
                  </div>
                  <div className="flex-1 rounded-3xl border border-blue-mist bg-cream/60 p-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                        {item.phase}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-3 py-0.5 text-[11px] font-semibold",
                          item.status === "In Progress"
                            ? "bg-sage-mist text-sage"
                            : "bg-blue-mist text-blue",
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section className="border-t border-blue-mist bg-blue-mist/30">
        <Reveal>
          <Eyebrow>Common Questions</Eyebrow>
          <h2 className="mt-4 max-w-xl font-display text-3xl text-navy md:text-4xl">
            About the initiative
          </h2>
        </Reveal>
        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={aboutFaqs} />
        </div>
      </Section>

      <CtaBanner
        title="Want to help build what comes next?"
        description="Whether it's an idea, an hour of your time, or a professional connection — there's a place for you in this initiative."
        primary={{ label: "Join the Initiative", href: "/join" }}
        secondary={{ label: "Meet Our Experts", href: "/interviews" }}
      />
    </>
  );
}
