import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative rounded-3xl border border-blue-mist bg-cream/60 p-7 transition-all duration-500",
        "hover:-translate-y-1.5 hover:border-blue-soft hover:shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  className,
  tone = "sage",
}: {
  children: ReactNode;
  className?: string;
  tone?: "sage" | "blue" | "sand";
}) {
  const tones = {
    sage: "bg-sage-mist text-sage",
    blue: "bg-blue-mist text-blue",
    sand: "bg-sand/25 text-ink-soft",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
