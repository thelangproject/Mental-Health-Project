export interface WellnessEvent {
  title: string;
  date: string;
  window: string;
  location: string;
  description: string;
  category: "Service" | "Awareness" | "Workshop" | "Speaker";
}

export const upcomingEvents: WellnessEvent[] = [
  {
    title: "Cards for a Cause: Fall Card-Making Drive",
    date: "October 2026",
    window: "Ongoing through the month",
    location: "South Windsor High School — Room 118",
    description:
      "Drop by during lunch or after school to make handwritten cards for patients at a local hospital and residents at a nearby nursing home. No experience necessary — just a little time and kindness.",
    category: "Service",
  },
  {
    title: "Mental Health Awareness Month Kickoff",
    date: "May 2027",
    window: "All month",
    location: "Schoolwide",
    description:
      "A month of daily resources, morning announcements, hallway displays, and a schoolwide wellness fair to open honest conversations about mental health.",
    category: "Awareness",
  },
  {
    title: "Managing Academic Pressure: A Student Workshop",
    date: "November 2026",
    window: "Afternoon session",
    location: "South Windsor High School — Library",
    description:
      "A student-led workshop on realistic strategies for handling academic stress, built around real questions submitted through our Anonymous Check-In form.",
    category: "Workshop",
  },
  {
    title: "Conversation With a Community Psychologist",
    date: "December 2026",
    window: "Evening, open to students and families",
    location: "South Windsor High School — Auditorium",
    description:
      "An open Q&A with a licensed psychologist from a local practice, covering stress, anxiety, and how families can support teens at home.",
    category: "Speaker",
  },
  {
    title: "Spring Wellness Fair",
    date: "April 2027",
    window: "After school",
    location: "South Windsor High School — Gymnasium",
    description:
      "Booths from school counselors, community organizations, and student clubs, plus interactive activities focused on stress relief and healthy habits.",
    category: "Awareness",
  },
];
