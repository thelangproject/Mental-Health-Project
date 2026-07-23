export interface TimelineItem {
  phase: string;
  title: string;
  description: string;
  status: "In Progress" | "Upcoming" | "Future Goal";
}

export const timeline: TimelineItem[] = [
  {
    phase: "Phase One",
    title: "Building the foundation",
    description:
      "Launching this resource library, connecting with our first school psychologists and counselors, and opening the Anonymous Check-In so students can share what they need.",
    status: "In Progress",
  },
  {
    phase: "Phase Two",
    title: "Expanding expert conversations",
    description:
      "Interviewing more school psychologists, counselors, and licensed mental health professionals, and publishing student-friendly articles based on what we learn.",
    status: "Upcoming",
  },
  {
    phase: "Phase Three",
    title: "Community action",
    description:
      "Organizing card-making drives for hospitals and nursing homes, hosting wellness fairs, and bringing in guest speakers for students and families.",
    status: "Upcoming",
  },
  {
    phase: "Phase Four",
    title: "Research and advocacy",
    description:
      "Running our first schoolwide anonymous survey, analyzing the results, and turning them into clear, actionable findings.",
    status: "Future Goal",
  },
  {
    phase: "Phase Five",
    title: "Presenting to school leadership",
    description:
      "Formally presenting our findings and recommendations to South Windsor school administration and the Board of Education, with the goal of shaping real policy and support.",
    status: "Future Goal",
  },
];
