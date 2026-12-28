// Short compatibility window for the exact, already published post-audit assets.
// Old JS/CSS bytes must match their original public content; never alias new JS/CSS
// to old hashed names. Legacy PDF download URLs intentionally point to corrected
// PDF bytes, so bookmarks do not preserve superseded claims.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const assert = require("assert/strict");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const manifest = JSON.parse(fs.readFileSync(path.join(build, "asset-manifest.json"), "utf8"));
const digest = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const cutoff = Date.parse("2027-01-05T00:00:00+09:00");
const retained = [
  ["static/js/main.79b02df2.js", "1dd29120fc1a5094ad617da2a1648f9df8dcea5f41d920e7df2eff441dfd6520"],
  ["static/js/main.fa633e38.js", "f399556a12e256619bd70360d6b8df511fa42f25075b523475bc7b5d52966b03"],
  ["static/js/main.096043d4.js", "386717e3759c20e87f22e0eca36838a49f1b8337a948ef79ae87a20ab9bff1c1"],
  ["static/css/main.b63b7557.css", "384e83671011351ce3f6c3f43eb8be29b63b7d6eddb12dd48b8a00abb34acfcf"],
];

const copyChecked = (source, destination, expected) => {
  assert.equal(digest(source), expected, `Compatibility source checksum mismatch: ${path.basename(source)}`);
  if (fs.existsSync(destination)) {
    assert.equal(digest(destination), expected, `Refusing to overwrite different existing asset: ${destination}`);
  } else {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(source, destination);
  }
  assert.equal(digest(destination), expected);
};

let copied = 0;
if (Date.now() < cutoff) {
  for (const [route, sha] of retained) {
    copyChecked(path.join(__dirname, "compat-assets", path.basename(route)), path.join(build, route), sha);
    copied += 1;
  }
}

// Stable download URLs for new shares. Previous published PDF filenames are
// compatibility aliases to the corrected PDFs, not immutable versions to archive.
for (const [lang, priorName] of [
  ["ko", "portfolio_ko.4c50fa95cff6c64e56c1.pdf"],
  ["en", "portfolio_en.8d4e4df0a5fa42df77c6.pdf"],
]) {
  const url = manifest.files[`static/media/portfolio_${lang}.pdf`];
  assert.ok(url && url.startsWith("/static/media/"), `Missing built ${lang} PDF`);
  const source = path.join(build, url.slice(1));
  const sha = digest(source);
  for (const route of [`downloads/portfolio-${lang}.pdf`, `static/media/${priorName}`]) {
    copyChecked(source, path.join(build, route), sha);
  }
}
console.log(`Verified ${copied} exact legacy JS/CSS assets and 4 corrected PDF aliases.`);
