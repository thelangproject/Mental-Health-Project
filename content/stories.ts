export interface StudentStory {
  id: string;
  label: string;
  title: string;
  story: string[];
  lesson: string;
  topics: string[];
}

// Shared anonymously, with identifying details removed or changed. These
// early reflections were contributed by initiative members to help launch
// this space — as the anonymous submission form (see /check-in) collects
// more voices, new stories will be added here in the same format, always
// with identifying information removed.
export const studentStories: StudentStory[] = [
  {
    id: "story-1",
    label: "Shared anonymously — Junior",
    title: "I thought asking for help meant I'd failed",
    story: [
      "For most of sophomore year, I told myself that if I just tried harder, the anxiety before every test would go away on its own. It didn't. It got to the point where I'd feel sick before first period most mornings.",
      "I finally talked to my school counselor, mostly because a friend physically walked me to the office. I was so sure they'd think I was overreacting. Instead, we made a plan together, and for the first time in months, I felt like the pressure had somewhere to go.",
      "It didn't fix everything overnight. But it was the first step that actually worked.",
    ],
    lesson:
      "Reaching out isn't giving up on handling things yourself — it's often what makes handling things possible.",
    topics: ["anxiety", "academic-pressure"],
  },
  {
    id: "story-2",
    label: "Shared anonymously — Sophomore",
    title: "Burnout looked like not caring anymore",
    story: [
      "I used to love the activities I was in. Then, somewhere in the middle of last year, I just stopped feeling anything about them. I kept showing up, but I felt numb, and I assumed that meant I didn't actually care about any of it anymore.",
      "A teacher noticed before I did. She didn't lecture me — she just asked what my week actually looked like on paper. Seeing it written out, I realized I hadn't had an unscheduled evening in over two months.",
      "Cutting back felt like failing at first. It turned out to be the only thing that brought any of the motivation back.",
    ],
    lesson:
      "Losing interest in things you used to love isn't always about the things — sometimes it's your body asking for room to breathe.",
    topics: ["burnout", "time-management"],
  },
  {
    id: "story-3",
    label: "Shared anonymously — Senior",
    title: "Moving here in tenth grade was harder than I let on",
    story: [
      "Nobody really tells you how lonely a full cafeteria can feel. I moved to town in the middle of high school, and for months I ate lunch scrolling my phone so it wouldn't look like I had no one to sit with.",
      "What changed things wasn't some big moment — it was joining one club because a poster looked interesting, and going back the second week even though the first week felt awkward.",
      "Two years later, some of those people are the closest friends I have. I wish I'd given it a chance sooner instead of assuming it was too late to start over.",
    ],
    lesson:
      "Loneliness convinces you that reaching out won't work. Usually, the only way to find out is to try it anyway.",
    topics: ["loneliness", "relationships"],
  },
  {
    id: "story-4",
    label: "Shared anonymously — Freshman",
    title: "I didn't know 'not sleeping' counted as a real problem",
    story: [
      "I was averaging maybe five hours a night for most of freshman fall, and I genuinely thought that was just what high school was like. I was irritable, foggy in class, and starting to dread mornings.",
      "It came up almost by accident, in a conversation with the school nurse about something unrelated. She asked a few questions about my sleep and helped me see how much it was affecting everything else — my mood, my focus, even how I was getting along with my family.",
      "Fixing my sleep schedule wasn't glamorous, but it changed more than almost anything else I tried that year.",
    ],
    lesson:
      "Some of the most treatable problems are the ones we've normalized the most. It's worth questioning what you've decided is 'just how things are.'",
    topics: ["sleep", "self-care"],
  },
];
