export interface TrustedSite {
  name: string;
  url: string;
  description: string;
}

export interface LibraryArticle {
  title: string;
  excerpt: string;
}

export interface ResourceTopic {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  overview: string[];
  tips: string[];
  library: LibraryArticle[];
  trustedSites: TrustedSite[];
  schoolResources: string[];
}

const crisisNote =
  "If you or someone you know is in immediate danger, call 911. For urgent emotional support, call or text 988 (Suicide & Crisis Lifeline) or text HOME to 741741 (Crisis Text Line) — both are free, confidential, and available 24/7.";

export const resourceTopics: ResourceTopic[] = [
  {
    slug: "stress",
    title: "Stress",
    icon: "Waves",
    tagline: "Understanding pressure and how to work with it, not against it.",
    overview: [
      "Stress is your body's natural response to demand — a test, a tight schedule, a difficult conversation. In small doses, it can sharpen focus. The trouble starts when stress becomes constant, leaving little room to recover between one pressure and the next.",
      "For students, stress often stacks: schoolwork, extracurriculars, jobs, family responsibilities, and social pressures can all hit at once. Recognizing stress early — in your body, thoughts, and behavior — makes it easier to respond before it builds up.",
    ],
    tips: [
      "Notice your early signals — a tight jaw, racing thoughts, trouble sleeping — before stress peaks.",
      "Break large tasks into smaller, concrete steps. Momentum reduces overwhelm more than willpower does.",
      "Build in real recovery time, not just less-busy time. Recovery means activities that actually restore you.",
      "Move your body. Even a 10-minute walk measurably lowers stress hormones.",
      "Talk about it. Naming what's stressful to a trusted adult or friend often makes it feel more manageable.",
    ],
    library: [
      {
        title: "The Difference Between Pressure and Overload",
        excerpt:
          "A short guide to telling the difference between stress that's motivating you and stress that's starting to hurt your health — plus how to tell someone before it reaches a breaking point.",
      },
      {
        title: "Five-Minute Resets Between Classes",
        excerpt:
          "Practical, discreet strategies students can use in a hallway, bathroom, or study hall to lower stress in the middle of a demanding day.",
      },
    ],
    trustedSites: [
      {
        name: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov",
        description: "Research-backed information on stress and coping.",
      },
      {
        name: "The Jed Foundation",
        url: "https://www.jedfoundation.org",
        description: "Emotional health resources built for teens and young adults.",
      },
    ],
    schoolResources: [
      "Your school counselor can help you rebalance a schedule that feels unmanageable.",
      "The Student Assistance Counselor (SAC) offers confidential, short-term support for stress and coping.",
      "Teachers and coaches can often adjust deadlines or expectations when they understand what's going on.",
    ],
  },
  {
    slug: "anxiety",
    title: "Anxiety",
    icon: "Wind",
    tagline: "Recognizing anxious patterns and finding grounded ways through them.",
    overview: [
      "Anxiety is worry that shows up in the body — a racing heart before a presentation, a spiraling 'what if' before a test, dread about a social situation that hasn't even happened yet. Everyone experiences anxiety sometimes; it becomes a concern when it's frequent, intense, or keeps you from doing things you care about.",
      "Anxiety often feels like it's telling you the truth about danger, even when the actual risk is low. Learning to notice that gap is one of the most useful skills a student can build.",
    ],
    tips: [
      "Try grounding: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste.",
      "Slow, extended exhales (in for 4, out for 6) signal safety to your nervous system faster than trying to 'just calm down.'",
      "Write down the anxious thought, then write what you'd tell a friend having that exact thought.",
      "Avoid using avoidance as your only strategy — it relieves anxiety short-term but often strengthens it long-term.",
      "If anxiety is disrupting sleep, school, or relationships most days, that's worth bringing to a professional, not just managing alone.",
    ],
    library: [
      {
        title: "What Anxiety Is Actually Trying to Do",
        excerpt:
          "An accessible explanation of the anxiety response — why it happens, why it can feel so convincing, and how understanding it reduces its grip.",
      },
      {
        title: "Talking to a Teacher About Test Anxiety",
        excerpt:
          "A script and a few real examples for approaching a teacher or counselor when anxiety is affecting your grades or your ability to show what you know.",
      },
    ],
    trustedSites: [
      {
        name: "Anxiety & Depression Association of America (ADAA)",
        url: "https://adaa.org",
        description: "Evidence-based resources specifically on anxiety disorders.",
      },
      {
        name: "Child Mind Institute",
        url: "https://childmind.org",
        description: "Clear, practical guidance for children, teens, and families.",
      },
    ],
    schoolResources: [
      "School psychologists can help assess whether anxiety may qualify for classroom accommodations.",
      "Counselors can coordinate quiet testing spaces or extended time when anxiety affects academic performance.",
    ],
  },
  {
    slug: "burnout",
    title: "Burnout",
    icon: "BatteryLow",
    tagline: "When exhaustion goes beyond needing a good night's sleep.",
    overview: [
      "Burnout is what happens when stress runs for too long without enough recovery. It shows up as emotional exhaustion, a sense of detachment from things you used to care about, and a drop in the sense that your effort matters.",
      "Among students, burnout is often mistaken for laziness or a bad attitude — including by the student experiencing it. It isn't either. It's a signal that the current pace isn't sustainable.",
    ],
    tips: [
      "Distinguish burnout from a busy week: burnout persists even after a weekend off.",
      "Look for the pattern of 'exhausted but wired' — tired all day, unable to switch off at night.",
      "Cut back on obligations that no longer feel meaningful, even temporarily, rather than adding more coping strategies on top.",
      "Reconnect with one small thing that used to feel good, without turning it into another obligation.",
      "Burnout recovery takes longer than people expect — weeks, not days. Be patient with the process.",
    ],
    library: [
      {
        title: "Burnout Isn't a Time-Management Problem",
        excerpt:
          "Why productivity hacks often fail to fix burnout, and what actually helps students recover their sense of motivation and energy.",
      },
      {
        title: "The Warning Signs Before Burnout Hits",
        excerpt:
          "A checklist students, parents, and educators can use to catch burnout early, before it affects grades, friendships, or health.",
      },
    ],
    trustedSites: [
      {
        name: "American Psychological Association (APA)",
        url: "https://www.apa.org",
        description: "Research on chronic stress, exhaustion, and recovery.",
      },
      {
        name: "Mental Health America",
        url: "https://www.mhanational.org",
        description: "Tools for recognizing burnout and building sustainable habits.",
      },
    ],
    schoolResources: [
      "Guidance counselors can help review course loads and extracurricular commitments that may be unsustainable.",
      "Many teachers are open to flexible deadlines when a student is transparent about burnout — asking early helps.",
    ],
  },
  {
    slug: "depression",
    title: "Depression",
    icon: "CloudRain",
    tagline: "More than sadness — and more treatable than it can feel.",
    overview: [
      "Depression is a persistent low mood, loss of interest, or numbness that lasts most of the day, most days, for two weeks or longer. It can look like sadness, but it can also look like irritability, fatigue, or simply feeling nothing at all.",
      "Depression is common, especially during the teenage years, and it is genuinely treatable. Reaching out is not a sign of weakness — it's the most effective first step toward feeling better.",
    ],
    tips: [
      "Depression often lies about how permanent it is. Feeling this way now does not mean feeling this way forever.",
      "Small, consistent actions — getting outside, keeping a regular sleep schedule, staying in touch with one person — matter more than big gestures.",
      "You don't need to understand why you feel this way before you ask for help.",
      "If you're supporting a friend, listening without trying to fix everything is often the most helpful thing you can do.",
      "Professional support — a counselor, therapist, or doctor — works. Treatment for depression has a strong track record.",
    ],
    library: [
      {
        title: "What Depression Can Look Like in Students",
        excerpt:
          "Depression in teens doesn't always look like sadness — it can look like anger, exhaustion, or disengaging from friends. Here's what to watch for in yourself or someone you care about.",
      },
      {
        title: "How to Start the Conversation With a Parent or Counselor",
        excerpt:
          "Opening up about depression can be the hardest part. A few real ways students have started that conversation, and what tends to happen next.",
      },
    ],
    trustedSites: [
      {
        name: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov",
        description: "Clinical information on depression, symptoms, and treatment.",
      },
      {
        name: "The Jed Foundation",
        url: "https://www.jedfoundation.org",
        description: "Teen-focused guidance on emotional health and seeking help.",
      },
    ],
    schoolResources: [
      "School psychologists and counselors are trained to talk through what you're experiencing, confidentially and without judgment.",
      "The nurse's office can help coordinate support and, if needed, connect you with resources outside of school.",
    ],
  },
  {
    slug: "loneliness",
    title: "Loneliness",
    icon: "UserRound",
    tagline: "Feeling disconnected, even in a full hallway.",
    overview: [
      "Loneliness is the gap between the connection you have and the connection you want — and it's possible to feel it even while surrounded by people. It's especially common during transitions: a new school, a friend group shifting, or moving to a new town.",
      "Loneliness isn't a character flaw or proof that something is wrong with you. It's a signal, the same way hunger signals a need for food — a signal that connection is worth prioritizing.",
    ],
    tips: [
      "Start small: one honest conversation does more for loneliness than being in a crowded room.",
      "Shared activities — clubs, teams, volunteering — create natural, low-pressure opportunities to connect.",
      "If reaching out feels risky, remember: most people are more open to connection than they let on.",
      "Loneliness and depression often travel together — if it's persistent, it's worth mentioning to a counselor.",
      "Being a reliable, low-key presence for someone else is one of the most effective ways to build real connection.",
    ],
    library: [
      {
        title: "Why Loneliness Doesn't Always Look Like Being Alone",
        excerpt:
          "You can feel isolated in a crowded cafeteria. A closer look at the difference between being alone and feeling lonely — and why the distinction matters.",
      },
      {
        title: "Rebuilding Connection After a Friend Group Changes",
        excerpt:
          "Friendships shift, especially in high school. Practical, low-pressure ways to expand your circle without forcing it.",
      },
    ],
    trustedSites: [
      {
        name: "Child Mind Institute",
        url: "https://childmind.org",
        description: "Guidance on social connection and adolescent development.",
      },
      {
        name: "Active Minds",
        url: "https://www.activeminds.org",
        description: "A student-focused organization built around peer connection.",
      },
    ],
    schoolResources: [
      "School counselors can help you find clubs or peer groups that match your interests.",
      "Many schools have peer mentoring or student ambassador programs designed exactly for this.",
    ],
  },
  {
    slug: "academic-pressure",
    title: "Academic Pressure",
    icon: "GraduationCap",
    tagline: "Grades matter — but they shouldn't come at the cost of your health.",
    overview: [
      "Academic pressure comes from many directions at once: expectations from parents, colleges, teachers, and often ourselves. Some pressure can motivate growth. Too much, sustained too long, can affect sleep, mood, and how you see your own worth.",
      "A core truth worth repeating: your value is not the same as your GPA. Colleges, employers, and — most importantly — the people who love you are looking for more than a transcript.",
    ],
    tips: [
      "Separate 'this grade matters' from 'this grade defines me.' Only one of those is true.",
      "Talk to teachers before a grade becomes a crisis — most would rather help early than see a student struggle silently.",
      "Compare yourself to your own progress, not to classmates' highlight reels.",
      "Build a schedule that includes rest as a non-negotiable, not a reward for finishing everything else.",
      "If pressure from home feels overwhelming, a counselor can help you and your family find a healthier way to talk about expectations.",
    ],
    library: [
      {
        title: "What Colleges Actually Look For",
        excerpt:
          "A grounded look at what admissions officers say matters most — and why it's rarely the single-minded pursuit of perfect grades.",
      },
      {
        title: "When 'Doing Your Best' Becomes 'Never Enough'",
        excerpt:
          "How to recognize when high standards have tipped into perfectionism, and small shifts that can make ambition feel lighter.",
      },
    ],
    trustedSites: [
      {
        name: "Challenge Success (Stanford University)",
        url: "https://challengesuccess.org",
        description: "Research on healthy achievement and reducing excessive academic pressure.",
      },
      {
        name: "The Jed Foundation",
        url: "https://www.jedfoundation.org",
        description: "Resources on balancing achievement with emotional wellbeing.",
      },
    ],
    schoolResources: [
      "Guidance counselors can help mediate conversations about course load, AP classes, and college expectations.",
      "Many teachers offer retakes, extensions, or office hours support — asking is rarely as risky as it feels.",
    ],
  },
  {
    slug: "relationships",
    title: "Relationships",
    icon: "Users",
    tagline: "Friendships, family, and dating — and the wellbeing tied to all of them.",
    overview: [
      "Relationships shape a huge part of how we feel day to day — friendships that lift us up, family dynamics that are complicated, or early dating experiences that come with their own pressures. Healthy relationships are built on respect, honesty, and the ability to disagree without fear.",
      "Learning to recognize the difference between normal relationship friction and something unhealthy — controlling behavior, disrespect, or pressure — is an important skill, and one worth building early.",
    ],
    tips: [
      "Healthy relationships allow you to say no without fear of punishment or guilt.",
      "Conflict isn't automatically a bad sign — how it's handled matters more than whether it happens.",
      "If a relationship consistently makes you feel smaller, more anxious, or unsafe, that's worth talking to a trusted adult about.",
      "Family conflict is common during adolescence — it doesn't mean something is broken, but ongoing tension is worth addressing with support.",
      "You're allowed to outgrow friendships. Not every relationship needs a dramatic ending to be over.",
    ],
    library: [
      {
        title: "What Healthy Disagreement Looks Like",
        excerpt:
          "Not all conflict is a red flag. A practical look at the difference between normal friction and warning signs worth taking seriously.",
      },
      {
        title: "Setting Boundaries Without Losing the Friendship",
        excerpt:
          "Real language students can use to set a boundary with a friend or partner — and why most healthy relationships survive it.",
      },
    ],
    trustedSites: [
      {
        name: "loveisrespect (a project of the National DV Hotline)",
        url: "https://www.loveisrespect.org",
        description: "Guidance specifically for teens on healthy relationships and dating.",
      },
      {
        name: "Child Mind Institute",
        url: "https://childmind.org",
        description: "Family communication and adolescent relationship resources.",
      },
    ],
    schoolResources: [
      "School counselors can help navigate difficult friendships, family stress, or relationship concerns confidentially.",
      "If a relationship ever feels unsafe, a counselor or trusted staff member can help connect you with additional support.",
    ],
  },
  {
    slug: "sleep",
    title: "Sleep",
    icon: "Moon",
    tagline: "The most underrated tool for mental health that students have.",
    overview: [
      "Sleep and mental health are deeply connected — poor sleep worsens anxiety, mood, and focus, while anxiety and stress make it harder to sleep. It's a cycle that's easy to fall into and genuinely possible to break.",
      "Most teenagers need 8–10 hours of sleep, but early school start times, homework, and screens make that hard to reach. Small, consistent changes tend to work better than dramatic overnight fixes.",
    ],
    tips: [
      "Keep a consistent wake-up time, even on weekends — it regulates your body clock more than bedtime does.",
      "Dim screens and bright lights an hour before bed; blue light delays your body's natural sleep signal.",
      "If your mind races at night, keep a notepad by your bed to 'park' worries and tasks for the morning.",
      "Caffeine after early afternoon can affect sleep quality even if you don't feel wired.",
      "If you regularly can't fall asleep, wake up repeatedly, or feel exhausted despite enough hours in bed, mention it to a doctor.",
    ],
    library: [
      {
        title: "Why Teenagers' Sleep Clocks Are Different",
        excerpt:
          "The biology behind why most teens naturally feel tired later at night — and what that means for balancing school and rest.",
      },
      {
        title: "Fixing a Broken Sleep Schedule Without an All-Nighter",
        excerpt:
          "Gradual, realistic strategies for resetting a sleep schedule that's drifted, without the crash-and-burn of trying to fix it in one night.",
      },
    ],
    trustedSites: [
      {
        name: "Sleep Foundation",
        url: "https://www.sleepfoundation.org",
        description: "Research-based sleep guidance, including teen-specific research.",
      },
      {
        name: "CDC — Sleep and Health",
        url: "https://www.cdc.gov/sleep",
        description: "Public health guidance on sleep and adolescent wellbeing.",
      },
    ],
    schoolResources: [
      "The school nurse can help identify whether a sleep issue may need a doctor's attention.",
      "Counselors can help troubleshoot schedules that are leaving too little time for rest.",
    ],
  },
  {
    slug: "time-management",
    title: "Time Management",
    icon: "CalendarClock",
    tagline: "Less about doing more, more about protecting what matters.",
    overview: [
      "Time management isn't about cramming more into a day — it's about making intentional choices about where your energy goes, so schoolwork, activities, and rest can actually coexist.",
      "Most time-management struggles aren't really about time. They're about competing priorities, unclear expectations, or difficulty starting tasks that feel overwhelming.",
    ],
    tips: [
      "Write tasks down somewhere outside your head — a planner, an app, even a sticky note. Mental to-do lists create background stress.",
      "Break big assignments into the very first physical step, not the whole project. Starting is usually the hardest part.",
      "Protect blocks of time for rest and things you enjoy the same way you'd protect time for an exam.",
      "Notice if perfectionism is what's actually slowing you down, not a lack of time.",
      "It's okay to say no to an extra commitment. Fewer things done well often beats many things done anxiously.",
    ],
    library: [
      {
        title: "The Planner Isn't the Problem",
        excerpt:
          "Why time-management struggles are often about motivation, overwhelm, or unclear priorities — not a lack of the right system.",
      },
      {
        title: "A Realistic Weekly Structure for Busy Students",
        excerpt:
          "A flexible template for balancing schoolwork, activities, and downtime, built around real student schedules, not idealized ones.",
      },
    ],
    trustedSites: [
      {
        name: "Challenge Success (Stanford University)",
        url: "https://challengesuccess.org",
        description: "Research-backed strategies for balancing workload and wellbeing.",
      },
      {
        name: "Mental Health America",
        url: "https://www.mhanational.org",
        description: "Practical tools for reducing overwhelm and building routines.",
      },
    ],
    schoolResources: [
      "Guidance counselors can help build a schedule that balances coursework with rest and activities.",
      "Peer tutoring and academic support centers can help make schoolwork itself feel more manageable.",
    ],
  },
  {
    slug: "self-care",
    title: "Self-Care",
    icon: "HeartHandshake",
    tagline: "Real self-care is a practice, not a purchase.",
    overview: [
      "Self-care gets misrepresented as something you buy or a single relaxing afternoon. Real self-care is closer to maintenance — the ongoing, sometimes unglamorous habits that keep you steady: sleep, movement, nutrition, connection, and honest reflection.",
      "The most effective self-care is often the least exciting: consistent sleep, regular meals, staying in touch with people who care about you, and giving yourself permission to rest without guilt.",
    ],
    tips: [
      "Self-care includes doing the hard, boring things — like actually going to bed on time.",
      "Notice the difference between numbing (scrolling for hours) and restoring (a walk, a real conversation, enough sleep).",
      "Build in small daily practices rather than relying on occasional big gestures.",
      "Self-care isn't selfish. Taking care of yourself is what allows you to show up for the people and things you care about.",
      "If self-care strategies aren't enough — and that's common — that's exactly when professional support helps most.",
    ],
    library: [
      {
        title: "Self-Care That Actually Works, Not Just Looks Good",
        excerpt:
          "The difference between self-care as an aesthetic and self-care as a practice — and why the second one matters far more for how you actually feel.",
      },
      {
        title: "A Realistic Weekly Self-Care Checklist",
        excerpt:
          "A short, honest checklist covering sleep, movement, connection, and rest — designed for a real student schedule, not a perfect one.",
      },
    ],
    trustedSites: [
      {
        name: "Mental Health America",
        url: "https://www.mhanational.org",
        description: "Tools and screening resources for building sustainable self-care habits.",
      },
      {
        name: "Headspace",
        url: "https://www.headspace.com",
        description: "Guided mindfulness and relaxation practices.",
      },
    ],
    schoolResources: [
      "School counselors can help build a personalized self-care plan that fits your actual schedule.",
      "Wellness rooms or quiet spaces, where available, can offer a few minutes of reset during the school day.",
    ],
  },
];

export const crisisResources = {
  note: crisisNote,
  items: [
    {
      name: "988 Suicide & Crisis Lifeline",
      description: "Call or text 988 for free, confidential support, 24/7.",
      contact: "Call or text 988",
    },
    {
      name: "Crisis Text Line",
      description: "Text with a trained crisis counselor, free and confidential.",
      contact: "Text HOME to 741741",
    },
    {
      name: "The Trevor Project",
      description: "Crisis support for LGBTQ+ young people, available 24/7.",
      contact: "1-866-488-7386",
    },
    {
      name: "Emergency Services",
      description: "If there is immediate danger to life, call for emergency help right away.",
      contact: "Call 911",
    },
  ],
};
