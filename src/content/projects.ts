import "server-only";
import overview from "../../projects-overview.json";
import projectImages from "./project-images.json";
import { projectStories } from "./project-stories";
import type { ProjectItem, Tone } from "./site";

type ProjectImage = { src: string; width: number; height: number; alt: string; caption: string };
const images: Record<string, ProjectImage[]> = projectImages;

/** Presentation and optional media only. Project information comes from the overview JSON. */
const presentation: Record<string, { category: string; tone: Tone; thumbnail?: string; video?: string; live?: string }> = {
  interviewllm: { category: "AI Tools", tone: "lavender" },
  fixo: { category: "Web & Mobile", tone: "mint" },
  "fixowa-bot": { category: "Automation", tone: "butter" },
  paperx: { category: "Fintech", tone: "sky" },
  "sewak-ai": { category: "AI Tools", tone: "peach" },
  tradellm: { category: "Fintech", tone: "lavender" },
  "expenses-tracker": { category: "Web Apps", tone: "mint" },
  pridito: { category: "AI Tools", tone: "pink" },
  connectllm: { category: "AI Tools", tone: "sky" },
};

function httpLink(value: string | undefined): string {
  if (!value) return "";
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:" ? url.href : ""; }
  catch { return ""; }
}

export const projectCards: ProjectItem[] = overview.projects.map(project => {
  const display = presentation[project.id];
  return {
    id: project.id,
    title: project.name,
    category: display?.category ?? project.category,
    description: project.tagline,
    status: project.status.split(" (")[0],
    tags: Array.from(new Set(Object.values(project.techStack).flat().filter((value): value is string => typeof value === "string"))).slice(0, 4),
    code: httpLink(project.repository),
    live: httpLink(display?.live),
    thumbnail: display?.thumbnail ?? images[project.id]?.[0]?.src ?? "",
    video: display?.video ?? "",
    tone: display?.tone ?? "peach",
  };
});

export const projectIds = overview.projects.map(project => project.id);

/** Select public fields explicitly; local source paths never reach the page or client props. */
export function getProject(id: string) {
  const project = overview.projects.find(item => item.id === id);
  const card = projectCards.find(item => item.id === id);
  if (!project || !card) return undefined;
  return {
    ...card,
    story: projectStories[id] ?? {
      name: card.title,
      intro: card.description,
      problem: project.overview.problemSolved,
      audience: project.overview.targetUsers,
      features: project.keyFeatures.slice(0, 4).map(description => ({ title: "Project feature", description })),
      chapters: [],
      technologies: card.tags,
    },
    images: images[id] ?? [],
    categoryFull: project.category,
    statusFull: project.status,
    overview: project.overview,
    features: project.keyFeatures,
    techStack: Object.entries(project.techStack).filter((entry): entry is [string, string[]] => Array.isArray(entry[1])),
    architecture: project.architecture,
    components: "subProjects" in project ? project.subProjects?.map(({ name, role }) => ({ name, role })) ?? [] : [],
    workflow: project.howUsersUse,
    assessment: {
      rating: project.power.powerRating,
      level: project.power.level,
      basis: project.power.basis,
      metrics: "metrics" in project.power ? Object.entries(project.power.metrics ?? {}) : [],
    },
    limitations: project.power.limitations,
    setup: {
      prerequisites: project.howToRun.prerequisites,
      steps: project.howToRun.steps,
      optionalBackend: "backendOptional" in project.howToRun ? project.howToRun.backendOptional ?? [] : [],
      ports: "defaultPorts" in project.howToRun ? Object.entries(project.howToRun.defaultPorts ?? {}) : [],
    },
    notes: project.id === "interviewllm"
      ? "InterviewLLM is a branded fork. Its original upstream is retained as a separate git remote for merges, and legacy upstream identifiers remain in the codebase."
      : project.notes,
    related: Object.entries(overview.ecosystemMap).filter(([, members]) => members.some(member => member === project.name || member.startsWith(`${project.name} (`))).map(([family, members]) => ({ family, members })),
  };
}

