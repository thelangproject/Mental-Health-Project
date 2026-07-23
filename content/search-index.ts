import { resourceTopics } from "./resources";
import { interviews } from "./interviews";

export interface SearchItem {
  title: string;
  description: string;
  href: string;
  group: string;
}

export const searchIndex: SearchItem[] = [
  {
    title: "About Us",
    description: "Who we are, why this initiative exists, and our long-term vision.",
    href: "/about",
    group: "Pages",
  },
  {
    title: "Resource Library",
    description: "Guides on stress, anxiety, sleep, relationships, and more.",
    href: "/resources",
    group: "Pages",
  },
  {
    title: "Expert Interviews",
    description: "Conversations with school psychologists and mental health professionals.",
    href: "/interviews",
    group: "Pages",
  },
  {
    title: "Student Stories",
    description: "Anonymous, hope-focused experiences from students.",
    href: "/stories",
    group: "Pages",
  },
  {
    title: "Anonymous Check-In",
    description: "Share how you're feeling, privately and anonymously.",
    href: "/check-in",
    group: "Pages",
  },
  {
    title: "Get Help",
    description: "Crisis resources, school services, and how to ask for help.",
    href: "/get-help",
    group: "Pages",
  },
  {
    title: "Community Impact",
    description: "Volunteer opportunities, events, and our impact so far.",
    href: "/impact",
    group: "Pages",
  },
  {
    title: "Research & Advocacy",
    description: "Findings, trends, and recommendations from our survey work.",
    href: "/research",
    group: "Pages",
  },
  {
    title: "Join the Initiative",
    description: "Ways to volunteer, partner, and get involved.",
    href: "/join",
    group: "Pages",
  },
  {
    title: "Contact",
    description: "Reach the South Windsor Wellness Initiative team.",
    href: "/contact",
    group: "Pages",
  },
  ...resourceTopics.map((topic) => ({
    title: topic.title,
    description: topic.tagline,
    href: `/resources/${topic.slug}`,
    group: "Resource Library",
  })),
  ...interviews.map((interview) => ({
    title: interview.name,
    description: `${interview.title} — ${interview.organization}`,
    href: `/interviews/${interview.slug}`,
    group: "Expert Interviews",
  })),
];
