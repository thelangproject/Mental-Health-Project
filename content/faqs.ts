export interface Faq {
  question: string;
  answer: string;
}

export const getHelpFaqs: Faq[] = [
  {
    question: "What happens when I talk to a school counselor or psychologist?",
    answer:
      "It starts as a conversation, not a formal process. You'll talk about what's going on, and together you'll figure out what kind of support would help — that might mean a follow-up check-in, a referral to an outside professional, or simply having someone to talk to regularly. Nothing is shared with parents, teachers, or administrators without your knowledge, except in situations involving safety.",
  },
  {
    question: "Will my parents find out if I talk to someone at school?",
    answer:
      "In most cases, conversations with a school counselor or psychologist are kept confidential. The main exception is if there's a risk to your safety or someone else's — in that case, a counselor is required to involve a trusted adult, and they'll typically tell you before doing so.",
  },
  {
    question: "What if I'm not sure my problem is 'serious enough'?",
    answer:
      "There's no minimum requirement to ask for support. If something is affecting your mood, sleep, focus, or relationships — even if you can't fully explain why — that's a good enough reason to talk to someone.",
  },
  {
    question: "What's the difference between 988 and the Crisis Text Line?",
    answer:
      "Both connect you with trained crisis counselors, free and confidentially, 24/7. 988 is best if you'd rather talk on the phone; Crisis Text Line (text HOME to 741741) is better if texting feels more comfortable. Neither requires you to be in a life-threatening situation — both are there for any level of crisis.",
  },
  {
    question: "How do I ask for help if I don't know what to say?",
    answer:
      "You don't need the right words. Something as simple as \"I haven't been doing okay lately and I don't really know why\" is more than enough to start. The person you're talking to will help guide the conversation from there.",
  },
  {
    question: "Can I use the Anonymous Check-In if I just want to vent, not get a response?",
    answer:
      "Yes. The check-in form lets you choose whether you'd like someone to follow up. If you'd rather just share what's on your mind without a response, that's completely fine — sharing it can still be a useful first step.",
  },
];

export const aboutFaqs: Faq[] = [
  {
    question: "Is this an official South Windsor Public Schools program?",
    answer:
      "The South Windsor Wellness Initiative is a student-led effort, developed in coordination with school staff and mental health professionals. We work alongside school resources — we don't replace them.",
  },
  {
    question: "Who runs the initiative?",
    answer:
      "A team of South Windsor students leads the initiative's day-to-day work, with guidance from school psychologists, counselors, and community mental health professionals who help ensure our resources are accurate and responsible.",
  },
];
