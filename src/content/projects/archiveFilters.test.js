import {
  buildArchiveEntry, matchesArchiveFilters, participationKind, restoreArchiveFilters,
  EMPTY_ARCHIVE_FILTERS,
} from "./archiveFilters";

const korean = {
  slug: "example", path: "/projects/example", title: "가상 회사", category: "SKALA 4기 - sLLM 및 Fine Tuning",
  role: "개인 과제 | 평가 검증", team: "개인 과제", summary: "학습 실습", stack: ["LoRA"],
};
const english = {
  ...korean, path: "/en/projects/example", title: "Fictional company",
  category: "SKALA Cohort 4 - sLLM and Fine Tuning", role: "Individual | evaluation", team: "Individual assignment",
};
const entry = buildArchiveEntry(korean, "coursework", english);

test("finds bilingual keywords, technology and exact course together", () => {
  expect(matchesArchiveFilters(entry, { query: "fictional LoRA", category: "coursework",
    course: korean.category, role: "individual" })).toBe(true);
  expect(matchesArchiveFilters(entry, { query: "없는검색어" })).toBe(false);
  expect(matchesArchiveFilters(buildArchiveEntry(english, "coursework", korean),
    { query: "가상 회사", course: korean.category, role: "data" })).toBe(true);
  expect(matchesArchiveFilters(entry, { role: "team" })).toBe(false);
});

test("uses participation labels and retains filters only when a returning card remains visible", () => {
  expect(participationKind("개인 과제, 조별 과제 5명")).toBe("mixed");
  expect(participationKind("6명 팀 프로젝트")).toBe("team");
  expect(restoreArchiveFilters({ query: "LoRA" }, [entry], "example").query).toBe("LoRA");
  expect(restoreArchiveFilters({ query: "not present" }, [entry], "example"))
    .toEqual(EMPTY_ARCHIVE_FILTERS);
});

test("does not newly index excluded-project technical descriptions", () => {
  const excluded = buildArchiveEntry({ slug: "supporty", title: "SUPPORTY", category: "Project", summary: "excluded marker", role: "excluded marker" }, "service");
  expect(matchesArchiveFilters(excluded, { query: "SUPPORTY" })).toBe(true);
  expect(matchesArchiveFilters(excluded, { query: "excluded marker" })).toBe(false);
});
