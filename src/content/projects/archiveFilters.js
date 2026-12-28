// Search and filters are based only on the public project catalogue; no API calls.
export const EMPTY_ARCHIVE_FILTERS = Object.freeze({ query: "", category: "", course: "", role: "" });
export const normalizeArchiveFilters = (value) => {
  const source = value && typeof value === "object" ? value : {};
  const filters = Object.fromEntries(Object.keys(EMPTY_ARCHIVE_FILTERS).map((key) => [
    key, typeof source[key] === "string" ? source[key] : "",
  ]));
  if (!["", "core", "service", "coursework"].includes(filters.category)) filters.category = "";
  if (!["", "individual", "team", "mixed", "other", "planning", "frontend", "backend", "data"].includes(filters.role)) filters.role = "";
  return filters;
};
const text = (value) => {
  if (Array.isArray(value)) return value.map(text).join(" ");
  return typeof value === "string" ? value.normalize("NFKC").toLocaleLowerCase() : "";
};
export const participationKind = (team) => {
  const value = text(team);
  const individual = /개인|(?:^|\s)1\s*인|solo|individual|one.person|one.member|single.participant/i.test(value);
  const group = /팀|조별|\bteam\b|\bgroup\b/i.test(value);
  return individual && group ? "mixed" : individual ? "individual" : group ? "team" : "other";
};
const rolePatterns = {
  planning: /기획|PM\b|프로덕트|UX|요구사항|planning|product|\bpm\b|requirements|user journey/i,
  frontend: /프론트|화면|UI\b|frontend|front.end|\breact\b|interface|design/i,
  backend: /백엔드|API\b|서버|backend|back.end|\bapi\b|server/i,
  data: /데이터|평가|검증|모델|SQL\b|data|evaluat|validat|model|\bsql\b|query/i,
};
export const buildArchiveEntry = (project, group, otherLocale) => {
  // Do not introduce new technical indexing for the excluded project.
  const limited = project.slug === "supporty";
  const searchable = (item) => [
    item?.slug, item?.title, item?.category, item?.team,
    ...(limited ? [] : [item?.summary, item?.role, item?.tags, item?.stack, item?.brief?.what]),
  ];
  const korean = project.path?.startsWith("/en") ? otherLocale : project;
  return {
    project, group,
    course: korean?.category || project.category || "",
    searchable: text([...searchable(project), ...searchable(otherLocale)]),
    participation: participationKind([project.team, otherLocale?.team]),
    roles: limited ? "" : text([project.role, otherLocale?.role]),
  };
};
export const matchesArchiveFilters = (entry, value) => {
  const filters = normalizeArchiveFilters(value);
  const tokens = text(filters.query).trim().split(/\s+/).filter(Boolean);
  const roleMatches = !filters.role ||
    (rolePatterns[filters.role] ? rolePatterns[filters.role].test(entry.roles) : entry.participation === filters.role);
  return (!filters.category || entry.group === filters.category) &&
    (!filters.course || entry.course === filters.course) &&
    roleMatches &&
    tokens.every((token) => entry.searchable.includes(token));
};
export const hasArchiveFilters = (filters) =>
  Object.values(normalizeArchiveFilters(filters)).some((value) => value.trim());
export const restoreArchiveFilters = (saved, entries, rememberedSlug) => {
  const filters = normalizeArchiveFilters(saved);
  if (filters.course && !entries.some((entry) => entry.course === filters.course)) {
    filters.course = "";
  }
  if (rememberedSlug) {
    const remembered = entries.find((entry) => entry.project.slug === rememberedSlug);
    // Pager navigation may select a project outside the current search.
    if (remembered && !matchesArchiveFilters(remembered, filters)) {
      return { ...EMPTY_ARCHIVE_FILTERS };
    }
  }
  return filters;
};
