import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sage">
        404
      </span>
      <h1 className="mt-5 max-w-lg text-balance font-display text-4xl text-navy md:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
        It may have moved, or the link might be outdated. Let&apos;s get you
        back to somewhere useful.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Button href="/">Back to Home</Button>
        <Link
          href="/get-help"
          className="text-sm font-medium text-blue hover:text-navy"
        >
          Need help right now?
        </Link>
      </div>
    </Container>
  );
}
