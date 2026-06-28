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
  "Securing milestones in technical arenas and fostering builder communities beyond the editor screen.";

export const competitionsGroupLabel = "Competitions";

export const leadershipGroupLabel = "Leadership & Volunteering";

export const competitionsLeadershipCards: CompetitionLeadershipCard[] = [
  {
    badge: "🏆",
    title: "SeaPerch Underwater Robotics Competition",
    achievement: "🥇 First Place Winner",
    description:
      "Led the hardware configuration and navigation programming of an autonomous underwater vehicle (AUV), securing 1st Place. Overcame hydrodynamic drag and sensor feedback constraints under competitive pressure.",
    kind: "competition",
  },
  {
    badge: "⚡",
    title: "Obstacle Course Navigation Challenge",
    achievement: "🥇 Best Performance / Speed Record",
    description:
      "Optimized real-time navigation paths for a robotic agent, achieving the top speed record for complex obstacle traversal through custom sensor mapping and calibration.",
    kind: "competition",
  },
  {
    badge: "🎯",
    title: "Mission-Based Systems Engineering",
    achievement: "🏆 Top Performer",
    description:
      "Successfully designed control algorithms and system states for robotic agents in multi-stage target retrieval missions, winning recognition for stability and execution speed.",
    kind: "competition",
  },
  {
    badge: "🤝",
    title: "IEEE Technical Volunteer Member",
    achievement: "Active Community Contributor",
    description:
      "Contributing as an active technical volunteer for IEEE, facilitating developer workshops and supporting local technical programs to promote engineering literacy.",
    kind: "leadership",
  },
  {
    badge: "🏅",
    title: "Outstanding Member of the Month (April)",
    achievement: "🏅 Best Member Award",
    description:
      "Honored with the Outstanding Member Award for leading collaborative community initiatives, managing event operations, and mentoring peers in web technologies.",
    kind: "leadership",
  },
];

export const achievementCards: AchievementCard[] = [
  {
    title: "SeaPerch — First Place",
    description:
      "First place in the SeaPerch underwater robotics competition—solving complex fluid dynamics and buoyancy constraints under extreme pressure.",
  },
  {
    title: "IEEE — Best Member",
    description:
      "Honored as Best Member of the Month (April) for managing event operations and mentoring peers in web technologies.",
  },
  {
    title: "Top Robotics Navigator",
    description: "Achieved the speed record in obstacle traversal through custom sensor mapping and calibration.",
  },
  {
    title: "Open Source Contributor",
    description: "Active technical contributor, maintaining projects and local developer workshops.",
  },
  {
    title: "Multi-Domain Builder",
    description: "Built projects spanning artificial intelligence, game development, and web systems.",
  },
  {
    title: "Prestige Standard",
    description:
      "Actively leading and managing personal technical projects with a product-focused, research-level discipline.",
  },
];

export const achievementsSectionHeading = "Honors & Inscribed Milestones";

export const achievementsSectionIntro =
  "Framed as academy certificates—competitions won, community leadership, and the steady craft behind the achievements.";

export const visionHeadline = "The Grand Vision";

export const visionIntro =
  "I am actively aligning my trajectory to contribute to the next generation of computing. My goal is to grow into a world-class computer scientist—pioneering breakthroughs in artificial intelligence and autonomous systems, working alongside minds that challenge the status quo.";

export const visionCoreTitle = "Future Destinations";

export const visionCoreLead =
  "I aim to study Computer Science at institutions that define the edge of research and global impact:";

export const visionAcademyRecordTitle = "Charted Path";

export const visionUniversities = [
  "Massachusetts Institute of Technology (MIT)",
  "Harvard University",
  "Stanford University",
] as const;

export const visionWhyTitle = "Core Driver";

export const visionWhyBody =
  "To stand at the vanguard of technological discovery. I am drawn to environments of extreme academic rigor—like MIT, Harvard, and Stanford—where theory is actively translated into real-world applications.";

export const visionMissionTitle = "Long-Term Mission";

export const visionMissionBody =
  "To engineer cognitive systems and software architectures that act as multipliers for human potential, solving critical global challenges and redefining how we interface with machine intelligence.";

export const projectsSectionHeading = "Academy Research Documents";
export const projectsSectionIntro =
  "Each repository is curated as an independent research folio—detailing core hypotheses, system architecture, technology stacks, and empirical results.";

export const skillsSectionHeading = "Houses of Mastery";
export const skillsSectionIntro =
  "Four houses organize the craft by domain: logic, engineering, creation, and vision—so strengths read like an academy roster, not a buzzword list.";

export const githubSectionTitle = "The Open Source Library";
export const githubSectionBody =
  "Open-source development is my digital forge. Here, I commit experiments, publish components, and maintain a transparent ledger of my learning rate, consistency, and structural engineering style.";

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

export const aboutHeadline = "Chronicle of a Young Scholar-Builder";

export const aboutParagraphs = [
  "I am Bishoy Simon—a young developer and innovator from Egypt—driven by curiosity, discipline, and a deep reverence for how elegant computing systems can expand human capability.",
  "My journey in engineering began by taking complex software systems apart. Drawing inspiration from Egypt's ancient builders and Alexandria's great scholars, what started as pure curiosity quickly transformed into a rigorous, daily habit of building, testing, and shipping functional prototypes.",
  "Today, my work spans artificial intelligence integrations, high-performance web applications, and immersive game development. I approach coding not merely as writing instructions, but as a medium for design, architectural layout, and solving real-world challenges.",
  "I believe technology is imagination backed by proof: empirical tests, performance iterations, and working code are how ideas earn their place in the world.",
  "The standard is high, and the trajectory is long. I dedicate my hours to studying algorithms, reading technical papers, refining logic, and building daily.",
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
  "The dialogue begins here.",
  "I am always looking to connect with builders, researchers, and mentors who are passionate about scaling AI and building robust systems. Let's discuss collaboration, research, or architecture.",
] as const;

export const contactEmailCtaLabel = "Email Me";
