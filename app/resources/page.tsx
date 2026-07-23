import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section } from "@/components/ui/section";
import { ResourceLibraryGrid } from "@/components/sections/resource-library-grid";
import { resourceTopics } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resource Library",
  description:
    "Student-friendly guides on stress, anxiety, burnout, depression, loneliness, academic pressure, relationships, sleep, time management, and self-care.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resource Library"
        title="Practical support for the things students are actually facing."
        description="Ten guides, written to be useful — not just aware. Each one includes real tips, trusted places to learn more, and how to find support at school."
      />

      <Section>
        <ResourceLibraryGrid topics={resourceTopics} />
      </Section>

      <CtaBanner
        title="Not sure where to start?"
        description="If something feels urgent, don't wait to search — go straight to our Get Help page for immediate, confidential support."
        primary={{ label: "Get Help Now", href: "/get-help" }}
        secondary={{ label: "Anonymous Check-In", href: "/check-in" }}
      />
    </>
  );
}
