import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/section";
import { CheckInForm } from "@/components/sections/checkin-form";

export const metadata: Metadata = {
  title: "Anonymous Check-In",
  description:
    "Share how you're feeling, anonymously and privately, and let us know what kind of support would help.",
};

export default function CheckInPage() {
  return (
    <>
      <PageHeader
        eyebrow="Anonymous Check-In"
        title="How are you doing, really?"
        description="This short, anonymous check-in takes about two minutes. There's no wrong answer — sharing what's going on is a meaningful first step."
      />
      <Container className="max-w-3xl py-16 md:py-20">
        <CheckInForm />
      </Container>
    </>
  );
}
