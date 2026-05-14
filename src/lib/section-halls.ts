/** “Hall / chamber” labels — paired with section `id`s in the DOM. */
export const sectionHallLabel = {
  about: "The Origin Hall",
  vision: "The Constellation Hall",
  competitions: "The Merit Hall",
  achievements: "Hall of Recognition",
  skills: "The Collegiate Wing",
  projects: "The Archive Wing",
  github: "The Open Source Library",
  atlas: "The Scholar's Atlas",
  contact: "Communication Chamber",
} as const;

export type SectionHallId = keyof typeof sectionHallLabel;
