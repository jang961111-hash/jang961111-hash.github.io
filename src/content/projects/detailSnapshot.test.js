import { getDetailSnapshot, splitProjectSummary } from "./detailSnapshot";

test("keeps the full text across lead and remainder, including numerical qualifiers", () => {
  const source = "교수 제공 실습입니다. 학습 582건과 검증 97건이 있습니다. 0.0862에서 0.3852로 바뀐 점수는 정확도가 아닙니다.";
  const { lead, remainder } = splitProjectSummary(source);
  expect(lead).toBe("교수 제공 실습입니다.");
  expect(lead + " " + remainder).toBe(source);
  expect(splitProjectSummary("The value is 0.42. Same data.").lead).toBe("The value is 0.42.");
});
test("presents existing role, scoped materials and result caveats without surfacing private context", () => {
  const project = { slug: "demo", role: "개인 과제 | 평가와 검증", summary: "가상 회사 개인 실습입니다. 교수 제공 학습 582건과 검증 97건을 사용했습니다.",
    context: "not for display", brief: { what: "교수 제공 챗봇", effect: "누락률 56%→9%\n한계: 외부 문항 58%" } };
  const snapshot = getDetailSnapshot(project);
  expect(snapshot.role).toContain("평가와 검증");
  expect(snapshot.data).toContain("582건");
  expect(snapshot.result).toContain("한계");
  expect(JSON.stringify(snapshot)).not.toContain("not for display");
  expect(getDetailSnapshot({ ...project, slug: "supporty" })).toBeNull();
});
