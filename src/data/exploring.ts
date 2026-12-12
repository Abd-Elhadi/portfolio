export type Interest = {
  id: string;
  title: string;
  question: string;
  status: "reading" | "building" | "studying" | "practicing";
};

/** Current intellectual interests. Questions are framed as open questions, not claimed expertise. */
export const interests: Interest[] = [
  {
    id: "robotics",
    title: "Robotics and autonomous systems",
    question: "How does a robot decide how to grasp an object it has never seen?",
    status: "reading",
  },
  {
    id: "vision",
    title: "Computer vision",
    question: "What does it take to classify packages reliably on a moving line?",
    status: "studying",
  },
  {
    id: "agents",
    title: "Multi-agent AI systems",
    question:
      "When does splitting work across agents help, and when does it only add failure modes?",
    status: "building",
  },
  {
    id: "distributed",
    title: "Distributed system architecture",
    question: "Where should consistency live when services own their own data?",
    status: "studying",
  },
  {
    id: "cloud",
    title: "Cloud-native infrastructure",
    question: "How small can the infrastructure be and still be reliable?",
    status: "building",
  },
  {
    id: "automation",
    title: "Automation of physical and digital workflows",
    question: "Which parts of a warehouse are hard to automate, and why?",
    status: "reading",
  },
  {
    id: "algorithms",
    title: "Algorithms and competitive programming",
    question: "Keeping problem-solving sharp, one problem at a time.",
    status: "practicing",
  },
];

export type Book = {
  title: string;
  authors: string;
  note: string;
  status: "reading-list" | "reading" | "finished";
};

export const reading: Book[] = [
  {
    title: "Modern Robotics: Mechanics, Planning, and Control",
    authors: "Kevin M. Lynch and Frank C. Park",
    note: "Recommended to me during a conversation with an Amazon robotics professional.",
    status: "reading-list",
  },
];
