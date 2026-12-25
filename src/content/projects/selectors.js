import { portfolioProjects } from "./data";
import { getLocalizedProject } from "./localize";

const coreProjectSlugs = ["ansim-ieum", "incident-agent-ablation", "skt-prompt-contest"];

// 옛 주소에 금지 표현이 있어 주소를 바꿨다. 이미 보낸 링크가 깨지지 않게 옛 주소는 새 주소로 넘긴다(11/30).
export const slugRedirects = {
  "skt-prompt-ansimcall": "skt-prompt-contest",
};

// 결과물 기록이 없어 상세 카드는 목록에 내리고 기록 칸 한 줄로만 남긴다(11/30 병헌 님 결정).
// 데이터는 지우지 않고 목록에서만 뺀다.
const hiddenSlugs = new Set(["jeonju-is-coding-challenge"]);

export const getOrderedProjects = () =>
  portfolioProjects.filter((project) => !hiddenSlugs.has(project.slug)).sort((left, right) => {
    if (!left.sortDate && !right.sortDate) {
      return 0;
    }

    if (!left.sortDate) {
      return 1;
    }

    if (!right.sortDate) {
      return -1;
    }

    return right.sortDate.localeCompare(left.sortDate);
  });

export const getProjectBySlug = (slug) =>
  hiddenSlugs.has(slug)
    ? null
    : portfolioProjects.find((project) => project.slug === slug) ?? null;

export const getCoreProjects = () =>
  coreProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter(Boolean);

// Course assignments are listed apart from services and hackathon entries.
const courseworkSlugs = new Set([
  "incident-agent-ablation",
  "skala-churn-modeling",
  "skala-lora-eval-audit",
  "skala-p-match",
  "skala-db-sql-lab",
  "sales-crm",
  "ops-sentinel",
  "skala-toxicity",
  "skala-aiops",
  "skala-copyright-rag",
]);

// Entries with no image go to the end of their group.
const trailingSlugs = new Set(["jeonju-is-coding-challenge"]);

export const getSupportingGroups = () => {
  const coreSlugSet = new Set(coreProjectSlugs);
  const supporting = getOrderedProjects().filter(
    (project) => !coreSlugSet.has(project.slug)
  );
  // 이미지 없는 카드가 묶음 첫 줄에 몰리면 이미지가 안 뜬 것처럼 보여 묶음 뒤로 보낸다(꼬투리 1회차 V01).
  const hasImage = (project) => Boolean(project.cardImage ?? project.heroImage);
  const byTrailing = (list) => {
    const lead = list.filter((project) => !trailingSlugs.has(project.slug));
    return [
      ...lead.filter(hasImage),
      ...lead.filter((project) => !hasImage(project)),
      ...list.filter((project) => trailingSlugs.has(project.slug)),
    ];
  };

  return [
    {
      id: "service",
      projects: byTrailing(
        supporting.filter((project) => !courseworkSlugs.has(project.slug))
      ),
    },
    {
      id: "coursework",
      projects: byTrailing(
        supporting.filter((project) => courseworkSlugs.has(project.slug))
      ),
    },
  ];
};

// Same order as the cards on the home page (used by the detail-page pager).
export const getSupportingProjects = () =>
  getSupportingGroups().flatMap((group) => group.projects);

export const getLocalizedCoreProjects = (lang = "ko") =>
  getCoreProjects().map((project) => getLocalizedProject(project, lang));

export const getLocalizedSupportingGroups = (lang = "ko") =>
  getSupportingGroups().map((group) => ({
    ...group,
    projects: group.projects.map((project) => getLocalizedProject(project, lang)),
  }));

export const getLocalizedSupportingProjects = (lang = "ko") =>
  getSupportingProjects().map((project) => getLocalizedProject(project, lang));
