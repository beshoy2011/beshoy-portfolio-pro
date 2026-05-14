import { skillHouses } from "@/lib/skill-houses";
import { visionUniversities } from "@/lib/content";

export type AcademyArchetype = "ai_builder" | "game_dev" | "researcher";

export type PathQuizChoice = "q1a" | "q1b" | "q1c" | "q1d" | "q2a" | "q2b" | "q2c" | "q2d" | "q3a" | "q3b" | "q3c" | "q3d";

export const pathQuizSteps = [
  {
    id: "q1",
    prompt: "What pulls you strongest right now?",
    options: [
      { id: "q1a" as const, label: "Models, data, and measurable intelligence" },
      { id: "q1b" as const, label: "Shipped apps, APIs, and reliable systems" },
      { id: "q1c" as const, label: "Worlds, feel, and playable craft" },
      { id: "q1d" as const, label: "Clear claims, proofs, and written rigor" },
    ],
  },
  {
    id: "q2",
    prompt: "Where do you happily lose hours?",
    options: [
      { id: "q2a" as const, label: "Training loops, metrics, ablations" },
      { id: "q2b" as const, label: "Architecture, DX, and polish" },
      { id: "q2c" as const, label: "Mechanics, juice, and player friction" },
      { id: "q2d" as const, label: "Reading, summarizing, structuring arguments" },
    ],
  },
  {
    id: "q3",
    prompt: "Your 90-day win looks like…",
    options: [
      { id: "q3a" as const, label: "A demo with numbers someone else can rerun" },
      { id: "q3b" as const, label: "A live URL people can touch" },
      { id: "q3c" as const, label: "A playable slice worth showing without explanation" },
      { id: "q3d" as const, label: "A memo + code artifact reviewers trust" },
    ],
  },
] as const;

const UNI = visionUniversities.join(" · ");

/** Three picks — one per step. */
export function resolveAcademyArchetype(step1: PathQuizChoice, step2: PathQuizChoice, step3: PathQuizChoice): AcademyArchetype {
  let ai = 0;
  let game = 0;
  let res = 0;
  const score = (c: PathQuizChoice) => {
    if (c.startsWith("q1")) {
      if (c === "q1a") ai += 3;
      if (c === "q1b") {
        ai += 1;
        res += 1;
      }
      if (c === "q1c") game += 3;
      if (c === "q1d") res += 3;
    }
    if (c.startsWith("q2")) {
      if (c === "q2a") ai += 2;
      if (c === "q2b") {
        ai += 1;
        res += 1;
      }
      if (c === "q2c") game += 2;
      if (c === "q2d") res += 2;
    }
    if (c.startsWith("q3")) {
      if (c === "q3a") ai += 2;
      if (c === "q3b") {
        ai += 1;
        game += 1;
      }
      if (c === "q3c") game += 2;
      if (c === "q3d") res += 2;
    }
  };
  score(step1);
  score(step2);
  score(step3);
  if (game >= ai && game >= res) return "game_dev";
  if (res >= ai && res >= game) return "researcher";
  return "ai_builder";
}

export function getArchetypeProfile(archetype: AcademyArchetype) {
  const common = {
    ai_builder: {
      title: "Path of the Model Architect",
      tagline: "You gravitate toward intelligence systems—metrics, iteration, and evidence over hype.",
      missions: [
        "Ship one public notebook or README with train/eval numbers on a fixed dataset.",
        "Add a reproducible script (seed + config) to your strongest AI-facing repo.",
        "Write a 6-line ‘failure log’ documenting one experiment that did not work—and why.",
      ],
      anchors: [
        { label: "Houses of Mastery", id: "skills" },
        { label: "Innovation Archive", id: "projects" },
        { label: "Goals & constellation", id: "vision" },
      ],
    },
    game_dev: {
      title: "Path of the World Builder",
      tagline: "You think in loops, feel, and friction—playable truth beats slide decks.",
      missions: [
        "Polish one core mechanic for 20 minutes of uninterrupted play—telemetry optional.",
        "Record a 30s silent clip showing juice: camera, audio, or pacing—not features.",
        "Publish a short ‘design pillars’ note beside your next build (3 bullets max).",
      ],
      anchors: [
        { label: "Innovation Archive", id: "projects" },
        { label: "Houses of Mastery", id: "skills" },
        { label: "Merit hall", id: "competitions" },
      ],
    },
    researcher: {
      title: "Path of the Evidence Scholar",
      tagline: "You want arguments that survive scrutiny—clear claims, limits, and next steps.",
      missions: [
        "Turn one repo into a one-page memo: hypothesis → method → result → limit.",
        "Add a ‘repro’ section: OS, versions, command to run, expected output shape.",
        "Pair one competition or honor with a concrete artifact link (not only the title).",
      ],
      anchors: [
        { label: "Hall of Recognition", id: "achievements" },
        { label: "Innovation Archive", id: "projects" },
        { label: "Scholar’s Atlas", id: "atlas" },
      ],
    },
  } as const;
  return common[archetype];
}

export function getFutureSimulation(archetype: AcademyArchetype | null): string {
  const a = archetype ?? "ai_builder";
  const lines = {
    ai_builder: `Future simulation (imagined arc — not prediction)\n\n• In ten years: you are known for systems that learn from messy reality—not slide decks.\n• Your public trail: a few flagship repos cited by students, a tool people still run, and talks that start with a demo.\n• The through-line: measurement discipline and generous documentation.\n\nKeep: one flagship; iterate in public; teach once a year.`,
    game_dev: `Future simulation (imagined arc — not prediction)\n\n• In ten years: you ship worlds people return to—small teams trust your taste and technical follow-through.\n• Your public trail: vertical slices, postmortems, and one cult-favorite mechanic others reference.\n• The through-line: feel + reliability in the same package.\n\nKeep: ship loops weekly; one “signature juice” moment per project.`,
    researcher: `Future simulation (imagined arc — not prediction)\n\n• In ten years: you are the person who closes the gap between claim and evidence—papers, code, and products align.\n• Your public trail: reproducible artifacts, sharp limitation sections, and mentored collaborators.\n• The through-line: clarity under uncertainty.\n\nKeep: memo-first; code second; brag only with numbers.`,
  };
  return lines[a];
}

export function getCareerSimulatorRoadmap(goal: string): string {
  const g = goal.trim().toLowerCase();
  if (!g) {
    return "Name a north star in one sentence (e.g. “MIT CS undergrad”, “research internship”, “ship a game on Steam”). I’ll mirror it to a practical arc—still rule-based, not a live model.";
  }
  if (/(mit|harvard|stanford|ivy|top cs|phd|graduate)/.test(g)) {
    return `Roadmap sketch — ${UNI}\n\n• Years 0–1: one flagship public project with evaluation + README as lab note.\n• Years 1–2: depth lane (AI systems OR graphics OR systems)—avoid three shallow tracks.\n• Evidence: competitions/community + consistent commits beat spikes.\n• Outreach: mentor/teach once; admissions and hiring both read for generosity and clarity.\n\nTune: reply with your current strongest repo name and I’ll suggest the next single milestone.`;
  }
  if (/(game|steam|unity|unreal|indie)/.test(g)) {
    return `Roadmap sketch — games\n\n• Vertical slice first: one loop, tuned, shippable build weekly.\n• Portfolio: trailer GIF + design pillars + technical postmortem (even 400 words).\n• Network: jam + discord critique; ship small often.\n\nNext: pick one mechanic and define “done” with three measurable checks.`;
  }
  if (/(ai|ml|llm|model|research)/.test(g)) {
    return `Roadmap sketch — AI builder\n\n• Baseline: reproducible train/eval on a public split; log configs.\n• Depth: one paper implemented with your own ablation table.\n• Product: wrap the model in a minimal UI or API so others can poke it.\n\nNext: choose evaluation metric + failure cases before adding architecture complexity.`;
  }
  return `General arc\n\n• 30 days: one shippable artifact with README, screenshots or numbers, and a single thesis line.\n• 90 days: second artifact that references the first (iteration, not restart).\n• Public cadence: small weekly notes > rare big drops.\n\nRefine your goal toward one verb (ship, study, compete) and one domain; I’ll tighten the plan further.`;
}

export type SkillHouseIntel = {
  id: string;
  name: string;
  score: number;
  strength: "high" | "mid" | "stretch";
  note: string;
};

/** Declarative “intelligence” from published house rosters — no external analysis API. */
export function getSkillIntelligence(): { headline: string; houses: SkillHouseIntel[] } {
  const houses = skillHouses.map((h) => ({
    id: h.id,
    name: h.name,
    score: h.skills.length * 10 + (h.id === "logic" ? 4 : 0),
    strength: "mid" as const,
    note: `${h.skills.slice(0, 2).join(" · ")}…`,
  }));
  const max = Math.max(...houses.map((x) => x.score));
  const min = Math.min(...houses.map((x) => x.score));
  const ranked = houses.map((h) => ({
    ...h,
    strength: h.score >= max - 2 ? ("high" as const) : h.score <= min + 2 ? ("stretch" as const) : ("mid" as const),
    note:
      h.score >= max - 2
        ? "Declared depth cluster — lead your story here first."
        : h.score <= min + 2
          ? "Stretch lane — one small shipped proof unlocks credibility fast."
          : "Balanced — tie to one flagship artifact when pitching.",
  }));
  return {
    headline: "Skill intelligence (from your published houses — advisory, not telemetry)",
    houses: ranked,
  };
}
