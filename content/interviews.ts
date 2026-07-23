export interface Interview {
  slug: string;
  name: string;
  title: string;
  organization: string;
  initials: string;
  summary: string;
  quote: string;
  date: string;
  questions: { q: string; a: string }[];
}

// Note: These founding conversations are composite, illustrative interviews
// created to establish the format and tone for this section. As the
// initiative's interview program launches, real conversations with South
// Windsor's school psychologists, counselors, and community professionals
// will be published here in the same format.
export const interviews: Interview[] = [
  {
    slug: "understanding-the-school-psychologist-role",
    name: "Dr. Amara Whitfield",
    title: "Licensed Clinical Psychologist",
    organization: "Riverbend Youth Counseling Center",
    initials: "AW",
    summary:
      "A conversation about what school psychologists actually do day to day, and why so few students know how to access them.",
    quote:
      "Most students think a school psychologist is only for a crisis. In reality, we'd much rather see you before things reach that point.",
    date: "September 2025",
    questions: [
      {
        q: "What's the biggest misconception students have about your role?",
        a: "That we're only involved once something has gone seriously wrong. In practice, a huge part of the job is early support — helping a student manage a rough patch before it becomes a bigger issue. You don't need a crisis to justify a conversation.",
      },
      {
        q: "What does a first meeting with a school psychologist usually look like?",
        a: "Much less formal than people expect. It's a conversation — what's going on, what's been hard lately, what would help. There's no test, no judgment, and nothing gets shared with parents or teachers without the student knowing, except in situations involving safety.",
      },
      {
        q: "What would you want every student to know?",
        a: "That asking for support is a sign of self-awareness, not weakness. The students who reach out early tend to have a much easier time than those who wait until things feel unmanageable.",
      },
    ],
  },
  {
    slug: "what-counselors-wish-students-knew",
    name: "Marcus Delgado",
    title: "School Counselor",
    organization: "Fairview Regional School District",
    initials: "MD",
    summary:
      "On the difference between academic counseling and emotional support — and why students often don't realize they can ask for both.",
    quote:
      "Come see us about the class you're struggling in and the thing that's actually keeping you up at night. It's usually the same conversation.",
    date: "October 2025",
    questions: [
      {
        q: "How do you divide your time between academics and emotional support?",
        a: "In reality, they're rarely separate. A student who comes in about a scheduling conflict often ends up talking about something much bigger — family stress, a friendship falling apart, anxiety about the future. We're trained to hold space for both.",
      },
      {
        q: "What keeps students from reaching out?",
        a: "Mostly the worry that their problem isn't 'big enough,' or that coming in will lead to something out of their control, like parents being called. In almost every case, the conversation stays between us unless there's a safety concern.",
      },
      {
        q: "What's one thing you wish every student understood?",
        a: "That you can just stop by. You don't need a referral, a crisis, or a specific reason. 'I don't really know what's wrong, I just don't feel like myself' is a completely valid reason to come in.",
      },
    ],
  },
  {
    slug: "supporting-a-friend-in-crisis",
    name: "Priya Nandakumar, LCSW",
    title: "Licensed Clinical Social Worker",
    organization: "Cedar Hill Family Services",
    initials: "PN",
    summary:
      "Practical guidance for students who are worried about a friend, including what to say, what not to promise, and when to involve an adult.",
    quote:
      "You are not responsible for saving your friend. You are responsible for getting them to someone who can help — and that's enough.",
    date: "November 2025",
    questions: [
      {
        q: "What should a student do if a friend confides something serious?",
        a: "Listen without panicking, and resist the urge to promise secrecy no matter what. Say something like, 'I care about you too much to keep this to myself — let's go talk to someone together.' Then follow through by getting a trusted adult involved.",
      },
      {
        q: "What's a common mistake well-meaning friends make?",
        a: "Trying to carry it entirely on their own, out of loyalty or fear of betraying trust. It's an enormous weight for a teenager to hold alone, and it isn't fair to expect that of yourself.",
      },
      {
        q: "What would you say to a student who feels guilty for 'telling on' a friend?",
        a: "That getting an adult involved isn't betrayal — it's often the most caring thing you can do. Almost every student who's been through this later says they're relieved someone stepped in.",
      },
    ],
  },
];
