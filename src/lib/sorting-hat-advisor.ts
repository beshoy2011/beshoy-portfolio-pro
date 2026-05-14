import { visionUniversities } from "@/lib/content";
import { skillHouses } from "@/lib/skill-houses";

export {
  getArchetypeProfile,
  getCareerSimulatorRoadmap,
  getFutureSimulation,
  getSkillIntelligence,
  pathQuizSteps,
  resolveAcademyArchetype,
  type AcademyArchetype,
  type PathQuizChoice,
} from "@/lib/academy-path-engine";

export const sortingHatSuggestedQuestions = [
  "What should I focus on next?",
  "Am I ready for MIT-level projects?",
  "What skills are missing in my profile?",
  "How should I prepare for top CS programs?",
] as const;

const UNI_LIST = visionUniversities.join(", ");

function norm(s: string) {
  return s.trim().toLowerCase();
}

/**
 * Lightweight advisory replies — no external API. Structured, concise tone.
 */
export function getSortingHatReply(question: string): string {
  const q = norm(question);
  if (!q) {
    return "State a goal in one line (e.g. AI depth, shipped web product, or competition math). I will map it to a focused next step.";
  }

  if (/(mit|harvard|stanford|university|college|admission|prep|application|sat|ec)/.test(q)) {
    return `University preparation\n• Evidence: ship 2–3 public repos with READMEs that read like mini papers (problem → method → result).\n• Curriculum signal: ${UNI_LIST} all reward sustained depth—pick one domain (e.g. ML systems or graphics) and show 6+ months of iteration.\n• Outreach: mentor one peer project; admissions readers notice teaching and clarity as much as trophies.`;
  }

  if (/(mit-level|ready|good enough|compare)/.test(q)) {
    return `Readiness (MIT-level projects)\n• You are “close” when a repo has: reproducible setup, tests or evaluation metrics, and a crisp limitation section.\n• If most work is tutorial-sized, prioritize one ambitious build with measurable outcomes (latency, accuracy, retention).\n• Aim for one artifact reviewers can run in under five minutes.`;
  }

  if (/(skill|missing|gap|weak|profile|resume)/.test(q)) {
    const houses = skillHouses.map((h) => `• ${h.name}: ${h.skills.slice(0, 3).join(", ")}…`).join("\n");
    return `Skills snapshot (from declared houses)\n${houses}\n• Close gaps by pairing theory with one shipped deliverable per house (logic → model card, builders → API + auth, creation → vertical slice, design → documented design system).`;
  }

  if (/(project|build|next|ship|idea|what to)/.test(q)) {
    return `Next projects (advisory)\n• Short cycle (2–4 weeks): instrumented CLI or API that solves one measurable pain.\n• Medium cycle (6–8 weeks): cross-stack product (web + persistence + simple model or game loop).\n• Long cycle: research-flavored write-up + code for a non-trivial baseline and ablation. Pick one horizon and finish publicly.`;
  }

  if (/(path|learn|roadmap|study|course)/.test(q)) {
    return `Learning paths\n• AI: Python fluency → linear algebra intuition → one classical ML pipeline → one neural net trained and evaluated on a fixed split.\n• Web: HTML/CSS semantics → React mental model → Next.js data fetching → auth + deploy on a real domain.\n• Games: engine basics → one polished mechanic → telemetry + tuning pass. Rotate depth quarterly; avoid parallel beginner tracks.`;
  }

  if (/(portfolio|site|beshoy|bishoy|who are you|about)/.test(q)) {
    return `Portfolio context\n• This site is framed as an innovation academy profile: research-style projects, house-grouped skills, and live GitHub telemetry.\n• For collaborators: lead with one flagship repo and a single sentence thesis per domain.`;
  }

  return `Advisory note\n• Refine your question toward outcome (ship, learn, or apply). Meanwhile: maintain one flagship repo, document decisions like a lab notebook, and prefer small public wins over private perfection.`;
}
