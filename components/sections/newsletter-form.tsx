"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p
        className={cn(
          "flex items-center gap-2 text-sm font-medium",
          dark ? "text-cream" : "text-navy",
        )}
      >
        <CheckCircle2 className="h-4 w-4 text-sage" />
        You&apos;re on the list — thank you!
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Mail
          className={cn(
            "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2",
            dark ? "text-cream/50" : "text-ink-soft",
          )}
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={cn(
            "w-full rounded-full border py-3 pl-11 pr-4 text-sm outline-none transition",
            dark
              ? "border-cream/20 bg-cream/5 text-cream placeholder:text-cream/40 focus:border-cream/40"
              : "border-blue-mist bg-cream/60 text-ink focus:border-blue-soft",
          )}
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "shrink-0 rounded-full px-6 py-3 text-sm font-medium transition disabled:opacity-60",
          dark
            ? "bg-cream text-navy hover:bg-cream/90"
            : "bg-navy text-cream hover:bg-blue",
        )}
      >
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-500">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
