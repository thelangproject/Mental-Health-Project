import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { footerLinks, site } from "@/content/site";
import { Container } from "@/components/ui/section";

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// This footer is intentionally a fixed dark navy band in both light and
// dark theme (a deliberate accent, like the CTA banner) — it uses literal
// hex values rather than the adaptive navy/cream tokens, which flip in
// dark mode so headings and surfaces stay legible on the page itself.
export function Footer() {
  return (
    <footer className="border-t border-blue-mist bg-[#14293a] text-[#faf8f3]/80">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 font-display text-lg text-[#faf8f3]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#faf8f3] text-[#14293a]">
                <span className="font-display text-base italic">S</span>
              </span>
              {site.name}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#faf8f3]/70">
              A student-led initiative connecting South Windsor students with
              mental health resources, expert voices, and meaningful ways to
              support one another — because every student deserves to feel
              heard, supported, and empowered.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                aria-label="Email us"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#faf8f3]/20 transition hover:bg-[#faf8f3]/10"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#faf8f3]/20 transition hover:bg-[#faf8f3]/10"
              >
                <InstagramGlyph />
              </a>
              <a
                href="tel:988"
                aria-label="Call 988"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#faf8f3]/20 transition hover:bg-[#faf8f3]/10"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <FooterColumn title="Explore" links={footerLinks.explore} />
          <FooterColumn title="Get Involved" links={footerLinks.getInvolved} />
          <FooterColumn title="Emergency Help" links={footerLinks.help} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#faf8f3]/10 pt-8 text-xs text-[#faf8f3]/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. A student-led,
            community-supported organization.
          </p>
          <p>
            In a crisis? Call or text{" "}
            <a href="tel:988" className="underline underline-offset-2">
              988
            </a>{" "}
            — available 24/7.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#faf8f3]/50">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-[#faf8f3]/75 transition hover:text-[#faf8f3]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
