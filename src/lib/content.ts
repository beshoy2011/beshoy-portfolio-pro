export type SkillCategory = {
  id: string;
  label: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "core",
    label: "Core Programming",
    items: ["Python", "JavaScript", "TypeScript"],
  },
  {
    id: "web",
    label: "Web Development",
    items: ["Next.js", "React", "Tailwind CSS", "Node.js"],
  },
  {
    id: "ai",
    label: "AI & Data",
    items: ["Machine Learning", "AI Integration", "Azure AI Services"],
  },
  {
    id: "games",
    label: "Game Development",
    items: ["Pygame", "Unity", "Unreal Engine"],
  },
  {
    id: "designux",
    label: "Design & UX",
    items: ["UI/UX Design", "Figma", "Motion Design"],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    items: ["Firebase", "Git", "GitHub", "Vercel"],
  },
];

export type AchievementCard = {
  title: string;
  description: string;
};

export type CompetitionLeadershipKind = "competition" | "leadership";

export type CompetitionLeadershipCard = {
  /** Decorative emoji shown as badge */
  badge: string;
  title: string;
  achievement: string;
  description: string;
  kind: CompetitionLeadershipKind;
};

export const competitionsLeadershipHeading = "Competitions & Leadership";

export const competitionsLeadershipIntro =
  "Hands-on wins in robotics and engineering challenges—plus leadership and community contribution beyond the keyboard.";

export const competitionsGroupLabel = "Competitions";

export const leadershipGroupLabel = "Leadership & Volunteering";

export const competitionsLeadershipCards: CompetitionLeadershipCard[] = [
  {
    badge: "🥇",
    title: "SeaPerch Underwater Robotics Competition",
    achievement: "🏆 First Place Winner",
    description:
      "Won first place in the SeaPerch robotics competition focusing on underwater engineering and problem solving.",
    kind: "competition",
  },
  {
    badge: "🥇",
    title: "Best Obstacle Course Performance",
    achievement: "🏆 Winner / Best Performance",
    description:
      "Recognized for outstanding performance in a competitive obstacle course challenge requiring speed, strategy, and precision.",
    kind: "competition",
  },
  {
    badge: "🥇",
    title: "Mission-Based Engineering Challenge",
    achievement: "🏆 Top Performer",
    description:
      "Successfully completed and ranked among the best participants in a structured mission-based engineering challenge.",
    kind: "competition",
  },
  {
    badge: "🤝",
    title: "IEEE Volunteer Member",
    achievement: "Active Contributor",
    description:
      "Volunteering with IEEE and contributing to technical and community activities in engineering and technology development.",
    kind: "leadership",
  },
  {
    badge: "🏅",
    title: "Best Member – April Month",
    achievement: "🏅 Best Member Award",
    description:
      "Recognized as Best Member of the Month (April) for outstanding contribution, engagement, and teamwork.",
    kind: "leadership",
  },
];

export const achievementCards: AchievementCard[] = [
  {
    title: "SeaPerch — First Place",
    description:
      "First place in the SeaPerch underwater robotics competition—engineering judgment, iteration, and precision under pressure.",
  },
  {
    title: "IEEE — Best Member (April)",
    description:
      "Recognized as Best Member of the Month for consistent contribution, collaboration, and leadership within the IEEE community.",
  },
  {
    title: "MIT Competition Finalist",
    description: "Ranked among hundreds of thousands of participants in an international competition.",
  },
  {
    title: "Global Programming Experience",
    description: "Participated in multiple international-level coding and technology challenges.",
  },
  {
    title: "Multi-Domain Builder",
    description: "Built projects across AI, game development, web applications, and interactive systems.",
  },
  {
    title: "Leadership Mindset",
    description:
      "Actively leading and managing personal technical projects with a product-focused, academy-level discipline.",
  },
];

export const achievementsSectionHeading = "Honors & inscribed milestones";

export const achievementsSectionIntro =
  "Framed as academy certificates—competition wins, community recognition, and the steady craft behind the work.";

export const visionHeadline = "The Grand Vision";

export const visionIntro =
  "My goal is to grow into a world-class computer scientist and engineer—contributing to meaningful innovation in artificial intelligence and software systems, from an environment that demands excellence.";

export const visionCoreTitle = "Future destinations";

export const visionCoreLead =
  "I aim to study Computer Science at institutions that define the edge of research and impact:";

export const visionAcademyRecordTitle = "Charted path";

export const visionUniversities = [
  "Massachusetts Institute of Technology (MIT)",
  "Harvard University",
  "Stanford University",
] as const;

export const visionWhyTitle = "Why";

export const visionWhyBody =
  "Because I want to be part of environments that push innovation, research, and real-world impact.";

export const visionMissionTitle = "Long-Term Mission";

export const visionMissionBody =
  "To build intelligent systems, creative tools, and technology products that solve real problems and inspire others to create.";

export const projectsSectionHeading = "Academy Research Documents";
export const projectsSectionIntro =
  "Each repository is bound as an academy research folio—abstract, methodology, technologies, and results—synthesized from live GitHub data, contributions, languages, and activity below.";

export const skillsSectionHeading = "Houses of Mastery";
export const skillsSectionIntro =
  "Four houses organize the craft by domain: logic, engineering, creation, and vision—so strengths read like an academy roster, not a buzzword list.";

export const githubSectionTitle = "The Open Source Library";
export const githubSectionBody =
  "I enjoy building, experimenting, and continuously improving through hands-on development. My GitHub reflects my journey of learning, creating, and refining ideas into working systems.";

export const signatureQuote =
  "Technology is not just code — it is imagination made real.";

/** Cinematic intro — appears as curtains reveal the hall. */
export const academyWelcomeLine = "Welcome to the Academy of Innovation";

export const heroAtmosphereLabel = "The Grand Entrance Hall";

export const heroRoleLine = "Young Innovator • AI Engineer • Game Developer";

export const heroTagline = "From Egypt to the future of innovation.";

/** Primary hero actions — academy seal styling in `HeroSection`. */
export const heroCtaEnterAcademy = "Enter Academy";
export const heroCtaExploreResearch = "Explore Journey";
export const heroCtaContact = "Contact the Innovator";

/** Legacy hero lines — context lives in About / Vision sections. */
export const heroIntro =
  "Building intelligent systems and interactive experiences from Egypt — with a long-term vision to study at MIT, Harvard, or Stanford.";

export const heroSupportingLine =
  "Focused on AI, game development, and turning ideas into real-world digital products.";

export const footerBio =
  "Young AI engineer, game developer, and creative technologist from Egypt—building intelligent, interactive work with the discipline of a research academy and the imagination of an inventor.";

export const aboutHeadline = "Chronicle of a young scholar-builder.";

export const aboutParagraphs = [
  "I am Beshoy Simon—a 14-year-old developer from Egypt—driven by curiosity, discipline, and a reverence for how elegant systems can change what people can do.",
  "I began as an explorer taking things apart in software; that curiosity became a habit of shipping: prototypes, games, models, and interfaces with real intent.",
  "My work spans AI systems, game development, and web technologies—always aiming for experiences that feel crafted, not merely coded.",
  "I believe technology is imagination with proof: prototypes, tests, and iteration are how ideas earn their place in the world.",
  "The path is early; the standard is not. I build, read, refine, and return to the work—daily.",
] as const;

export const aboutStats = [
  { label: "Base", value: "Egypt" },
  { label: "Age", value: "14" },
  { label: "Focus", value: "AI · Games · Web" },
  { label: "Rhythm", value: "Daily" },
] as const;

export const contactSectionTitle = "Communication Chamber";

export const contactClosingLine = "Let's build something meaningful.";

export const contactSectionIntroParagraphs = [
  contactClosingLine,
  "Open to collaboration, opportunities, and discussions around AI, software, and creative technology.",
] as const;

export const contactEmailCtaLabel = "Email Me";
