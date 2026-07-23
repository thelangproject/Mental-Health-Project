import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

// Like the Footer, this banner is a fixed dark navy accent band in both
// light and dark theme, so it uses literal hex values instead of the
// adaptive navy/cream/sage-soft tokens (which flip in dark mode).
export function CtaBanner({
  eyebrow = "Get Involved",
  title,
  description,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-[#14293a] py-20 text-[#faf8f3] md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#597256]/20 blur-3xl animate-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#3b5f77]/25 blur-3xl animate-float"
      />
      <Container className="relative text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c3d4bd]">
            {eyebrow}
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-balance font-display text-3xl leading-tight md:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#faf8f3]/75 md:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={primary.href}
              size="lg"
              className="bg-[#597256] text-[#faf8f3] hover:bg-[#597256]/90"
            >
              {primary.label}
            </Button>
            {secondary && (
              <Button
                href={secondary.href}
                size="lg"
                className="border border-[#faf8f3]/30 bg-transparent text-[#faf8f3] hover:bg-[#faf8f3]/10"
              >
                {secondary.label}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
