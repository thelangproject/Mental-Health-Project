"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { ResourceIcon } from "@/components/ui/icon-map";
import type { ResourceTopic } from "@/content/resources";

export function ResourceLibraryGrid({ topics }: { topics: ResourceTopic[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.overview.join(" ").toLowerCase().includes(q),
    );
  }, [topics, query]);

  return (
    <div>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          placeholder="Search topics — e.g. sleep, stress, friendships…"
          aria-label="Search resource library"
          className="w-full rounded-full border border-blue-mist bg-cream/70 py-3 pl-11 pr-4 text-sm text-ink outline-none transition focus:border-blue-soft"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-ink-soft">
          No topics match “{query}.” Try a different search, or{" "}
          <Link href="/get-help" className="text-blue underline">
            visit Get Help
          </Link>{" "}
          for immediate support.
        </p>
      ) : (
        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((topic) => (
            <RevealItem key={topic.slug}>
              <Link href={`/resources/${topic.slug}`} className="block h-full">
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
                </Card>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </div>
  );
}
