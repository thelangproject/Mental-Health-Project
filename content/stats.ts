export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

// Honest, current figures reflecting where the initiative stands today —
// not projected or aspirational numbers. Updated as the initiative grows.
export const currentStats: Stat[] = [
  {
    label: "Wellness resource guides published",
    value: 10,
    description: "Covering stress, anxiety, sleep, relationships, and more.",
  },
  {
    label: "Founding professional conversations",
    value: 3,
    description: "With more expert interviews launching this year.",
  },
  {
    label: "Founding student members",
    value: 12,
    description: "South Windsor students leading this work.",
  },
  {
    label: "Partner mental health professionals",
    value: 4,
    description: "Advising on accuracy and responsible resource-building.",
  },
];

export interface GoalStat {
  label: string;
  target: string;
  description: string;
}

export const yearOneGoals: GoalStat[] = [
  {
    label: "Students reached",
    target: "500+",
    description: "Through resources, events, and school-wide outreach.",
  },
  {
    label: "Expert interviews published",
    target: "12+",
    description: "With school psychologists, counselors, and clinicians.",
  },
  {
    label: "Community service projects",
    target: "6+",
    description: "Card-making drives, wellness fairs, and volunteer events.",
  },
  {
    label: "Volunteer hours logged",
    target: "300+",
    description: "Contributed by student members and partners.",
  },
];
