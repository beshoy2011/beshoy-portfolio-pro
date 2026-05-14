export type SkillHouseId = "logic" | "builders" | "creation" | "vision";

export type SkillHouse = {
  id: SkillHouseId;
  name: string;
  motto: string;
  skills: readonly string[];
  /** Maps to Lucide icon in the skills section (keeps this module server-safe). */
  crest: "sparkles" | "gamepad" | "layers" | "palette";
};

export const skillHouses: readonly SkillHouse[] = [
  {
    id: "logic",
    name: "House of Logic",
    motto: "AI · Algorithms · Problem Solving",
    skills: ["Artificial Intelligence", "Machine Learning", "Python", "Algorithms"],
    crest: "sparkles",
  },
  {
    id: "builders",
    name: "House of Builders",
    motto: "Web · Backend · Systems",
    skills: ["Next.js", "React", "Node.js", "Systems & APIs"],
    crest: "layers",
  },
  {
    id: "creation",
    name: "House of Creation",
    motto: "Games · Design · Interaction",
    skills: ["Unity", "Unreal Engine", "Pygame", "Interactive design"],
    crest: "gamepad",
  },
  {
    id: "vision",
    name: "House of Vision",
    motto: "UI/UX · Creativity · Innovation",
    skills: ["UI/UX Design", "Motion design", "Figma", "Frontend craft"],
    crest: "palette",
  },
] as const;

export const skillHousesSortedLabel = "Four houses · one pursuit: excellence";
