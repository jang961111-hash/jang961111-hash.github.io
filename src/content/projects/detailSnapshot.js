// Use already-published copy only. No new claim, metric or data source is inferred.
const clean = (value) => typeof value === "string" ? value.trim() : "";
const sentences = (value) => {
  const source = clean(value);
  if (!source) return [];
  // Preserve every original word and do not split decimal points or dates.
  return source.split(/(?<=[.!?])\s+|\n+/).map((part) => part.trim()).filter(Boolean);
};

export const splitProjectSummary = (value) => {
  const source = clean(value);
  if (!source) return { lead: "", remainder: "" };
  // Find the first full sentence or line, leaving the remainder byte-for-byte
  // (apart from surrounding whitespace) rather than reconstructing a claim.
  const boundary = /[.!?](?=\s|$)|\n/.exec(source);
  if (!boundary) return { lead: source, remainder: "" };
  const end = boundary.index + (boundary[0] === "\n" ? 0 : 1);
  const lead = source.slice(0, end).trim();
  // Do not divide emphasis markup mid-span.
  if ((lead.match(/\*\*/g) ?? []).length % 2) {
    return { lead: source, remainder: "" };
  }
  return { lead, remainder: source.slice(end).trim() };
};

const contextTokens = /데이터|검증셋|샘플|문항|질문|설문|모의|가상|제공|dataset|questions?|survey|samples?|simulat|fictional|provided|training data|records|rows/i;
const countTokens = /\d[\d,.]*\s*(?:건|명|문항|개|rows|samples|questions|records|respondents|cases|users)/i;
const resultTokens = /향상|감소|상승|절감|낮췄|줄였|개선|교정|통과|reduc|improv|increas|correct|rose|fell|passed|decreas/i;

const contextPreview = (project) => {
  // Only use text already presented on this detail page. The private/internal
  // context field is deliberately not surfaced.
  const options = [
    ...sentences(project.brief?.what),
    ...sentences(project.brief?.how),
    ...sentences(project.summary),
  ].filter((line) => contextTokens.test(line));
  const scored = options.map((line, index) => ({
    line,
    score: (countTokens.test(line) ? 4 : 0) + (/제공|가상|모의|설문|provided|fictional|simulat|survey/i.test(line) ? 3 : 0)
      - (resultTokens.test(line) ? 4 : 0) - (line.length > 170 ? 2 : 0) - index * 0.01,
  })).sort((left, right) => right.score - left.score);
  return scored[0]?.line || clean(project.brief?.what);
};

export const getDetailSnapshot = (project) => {
  if (project.slug === "supporty") return null;
  const role = clean(project.cardRole) || clean(project.role);
  const roleParts = role.split(" | ");
  // Keep an exact, informative role excerpt; the complete role remains below.
  const rolePreview = role.length > 100 && roleParts.length > 1
    ? [roleParts[0], roleParts[1].split(", ").slice(0, 2).join(", ")].join(" | ")
    : role;
  return {
    ...splitProjectSummary(project.summary),
    role: rolePreview,
    data: contextPreview(project),
    // Preserve the complete result and any accompanying caveats.
    result: clean(project.brief?.effect) || clean(project.cardResult),
  };
};
