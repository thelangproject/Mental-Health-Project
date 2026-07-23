import { CalendarDays, MapPin } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/card";
import type { WellnessEvent } from "@/content/events";
import { cn } from "@/lib/utils";

const categoryTone: Record<WellnessEvent["category"], "sage" | "blue" | "sand"> = {
  Service: "sage",
  Awareness: "blue",
  Workshop: "sand",
  Speaker: "blue",
};

export function EventsCalendar({ events }: { events: WellnessEvent[] }) {
  return (
    <RevealGroup className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <RevealItem key={event.title}>
          <div
            className={cn(
              "flex h-full flex-col rounded-3xl border border-blue-mist bg-cream/60 p-7",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <Badge tone={categoryTone[event.category]}>
                {event.category}
              </Badge>
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                {event.date}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl text-navy">
              {event.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
              {event.description}
            </p>
            <div className="mt-5 space-y-1.5 border-t border-blue-mist pt-4 text-xs text-ink-soft">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5" />
                {event.window}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                {event.location}
              </div>
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
