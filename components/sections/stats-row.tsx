import { AnimatedCounter } from "@/components/ui/animated-counter";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { Stat } from "@/content/stats";

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <RevealGroup className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
      {stats.map((stat) => (
        <RevealItem key={stat.label}>
          <div className="rounded-3xl border border-blue-mist bg-cream/60 p-6 text-center md:p-8">
            <p className="font-display text-4xl text-navy md:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              {!stat.suffix && "+"}
            </p>
            <p className="mt-3 text-sm font-semibold text-ink">
              {stat.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              {stat.description}
            </p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export function GoalStatsRow({
  goals,
}: {
  goals: { label: string; target: string; description: string }[];
}) {
  return (
    <RevealGroup className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
      {goals.map((goal) => (
        <RevealItem key={goal.label}>
          <div className="rounded-3xl border border-sage-soft bg-sage-mist/50 p-6 text-center md:p-8">
            <p className="font-display text-4xl text-sage md:text-5xl">
              {goal.target}
            </p>
            <p className="mt-3 text-sm font-semibold text-ink">
              {goal.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              {goal.description}
            </p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
