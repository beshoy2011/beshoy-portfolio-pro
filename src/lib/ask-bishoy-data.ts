export type AskBishoyEntry = {
  id: string;
  question: string;
  /** Short, thoughtful response (plain text) */
  answer: string;
};

export const askBishoyEntries: AskBishoyEntry[] = [
  {
    id: "best-project",
    question: "Best project?",
    answer:
      "The AI mental health support work stands out for pairing modern AI services with a calm, trustworthy experience. Eduverse captures how I like to teach—hands-on, web-native, and momentum-driven. My games (F A E Shooter, OpenCV snake, 2D racing) are where I obsess over feel, menus, and systems that stay fun run after run.",
  },
  {
    id: "favorite-tech",
    question: "Favorite technology?",
    answer:
      "Next.js and TypeScript for interfaces that need to feel instant, Python for AI and Pygame when the loop has to feel great, and Unity when gameplay depth is the goal. I pick tools that stay honest under real constraints.",
  },
  {
    id: "why-ai",
    question: "Why AI?",
    answer:
      "Because the best AI work is useful without being loud: it supports decisions, lowers friction, and respects the human in the loop. I care about systems that are clear, safe, and genuinely helpful—not gimmicks.",
  },
  {
    id: "future-goals",
    question: "Future goals?",
    answer:
      "Study Computer Science at a leading research university like MIT, Harvard, or Stanford; keep building in AI and games; and ship products that solve real problems and inspire others to build.",
  },
];
