import { portfolioProjects } from "./data";
import { principles } from "../records";

const project = (slug) => portfolioProjects.find((p) => p.slug === slug);
const allText = (value) => JSON.stringify(value);

test("verified course names and separate coursework dates are preserved", () => {
  const names = {
    "skala-db-sql-lab": "스마트 데이터 이해 및 활용",
    "skala-lora-eval-audit": "sLLM 및 Fine Tuning",
    "skala-p-match": "Agile 방법론 및 MSA 개발",
    "skala-aiops": "모델 서빙 및 AIOps 구성",
    "skala-copyright-rag": "RAG Pipeline 설계 및 구축",
    "incident-agent-ablation": "AI 서비스 개발 Mini-project",
    "skala-toxicity": "데이터분석 Mini Project",
  };
  Object.entries(names).forEach(([slug, name]) => expect(project(slug).category.ko).toContain(name));
  expect(project("skala-db-sql-lab").period.ko).toContain("07.26 과제");
  expect(project("skala-db-sql-lab").story.solution.ko).toContain("Q16 EXCEPT는 별도 문항");
});

test("public metrics preserve verified denominators and scope", () => {
  const daily = project("dailylog");
  expect(daily.metrics[1].value).toBe("74.7%");
  expect(daily.metrics[1].label.ko).toContain("95응답 중 71건");
  expect(daily.caseStudy.content.ko).toContain("미측정");
  const ansim = project("ansim-ieum");
  expect(ansim.metrics[3].value.ko).toBe("25건");
  expect(ansim.metrics[3].label.ko).toContain("중복");
  expect(allText(principles)).toContain("11/16 최종결과보고");
  expect(project("skala-toxicity").metrics[2].label.ko).toContain("781/927");
  expect(project("incident-agent-ablation").metrics[0].label.ko).toContain("원본24·최종23");
  expect(project("incident-agent-ablation").highlights.ko[6]).toContain("227 통과 + 3 예상 실패");
  expect(project("ops-sentinel").metrics[0].label.ko).toContain("H2·AI mock");
});

test("team and post-submission verification claims are bounded", () => {
  expect(project("loggy").team.ko).toContain("6명");
  expect(project("loggy").team.ko).toContain("커밋 작성자 5명");
  expect(project("argus").sections[0].body.ko).toContain("11/25 main에 병합");
  expect(project("sales-crm").brief.how.ko).toContain("발표자·팀장은 확인되지 않음");
});
