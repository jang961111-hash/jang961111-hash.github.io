const fs = require("fs");
const path = require("path");

const buildDir = path.join(__dirname, "..", "build");
const buildIndexPath = path.join(buildDir, "index.html");
const projectsSourcePath = path.join(
  __dirname,
  "..",
  "src",
  "content",
  "projects",
  "data.js"
);

const ensureFileExists = (filePath) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Required file not found: ${filePath}`);
  }
};

const readProjectSlugs = () => {
  const source = fs.readFileSync(projectsSourcePath, "utf8");
  const slugMatches = source.matchAll(/slug:\s*"([^"]+)"/g);

  // selectors.js의 hiddenSlugs(목록에서 내린 카드)는 정적 경로도 만들지 않는다.
  const selectorsSource = fs.readFileSync(
    path.join(path.dirname(projectsSourcePath), "selectors.js"),
    "utf8"
  );
  const hiddenBlock = selectorsSource.match(/hiddenSlugs = new Set\(\[([^\]]*)\]/);
  const hidden = new Set(
    hiddenBlock ? Array.from(hiddenBlock[1].matchAll(/"([^"]+)"/g), ([, s]) => s) : []
  );

  // slugRedirects의 옛 주소도 정적 경로를 만들어 두어야 앱이 새 주소로 넘겨 줄 수 있다.
  const redirectBlock = selectorsSource.match(/slugRedirects = \{([^}]*)\}/);
  const oldSlugs = redirectBlock
    ? Array.from(redirectBlock[1].matchAll(/"([^"]+)":/g), ([, s]) => s)
    : [];

  return [
    ...new Set([...Array.from(slugMatches, ([, slug]) => slug), ...oldSlugs]),
  ].filter((slug) => !hidden.has(slug));
};

const copyIndexToRoute = (segments) => {
  const routeDir = path.join(buildDir, ...segments);
  const routeIndexPath = path.join(routeDir, "index.html");

  fs.mkdirSync(routeDir, { recursive: true });
  fs.copyFileSync(buildIndexPath, routeIndexPath);
};

const generateRouteAliases = () => {
  ensureFileExists(buildIndexPath);
  ensureFileExists(projectsSourcePath);

  const projectSlugs = readProjectSlugs();

  copyIndexToRoute(["en"]);

  projectSlugs.forEach((slug) => {
    copyIndexToRoute(["projects", slug]);
    copyIndexToRoute(["en", "projects", slug]);
  });

  console.log(
    `Generated static route aliases for ${projectSlugs.length} project detail routes.`
  );
};

generateRouteAliases();
