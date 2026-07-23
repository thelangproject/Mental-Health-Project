import {
  Waves,
  Wind,
  BatteryLow,
  CloudRain,
  UserRound,
  GraduationCap,
  Users,
  Moon,
  CalendarClock,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Waves,
  Wind,
  BatteryLow,
  CloudRain,
  UserRound,
  GraduationCap,
  Users,
  Moon,
  CalendarClock,
  HeartHandshake,
};

export function ResourceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Waves;
  return <Icon className={className} aria-hidden="true" />;
}
