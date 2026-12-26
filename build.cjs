const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "dist");
const requiredFiles = ["index.html", "residential.html", "commercial.html", "helpful-advice.html", "news-insights.html", "privacy.html", "terms.html", "style.css", "script.js", "robots.txt", "sitemap.xml", "cf620845b11e4d6fab57f2b3899f4f3e.txt"];

for (const file of requiredFiles) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Required website file is missing: ${file}`);
  }
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of requiredFiles) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

const images = path.join(root, "images");
if (fs.existsSync(images)) {
  fs.cpSync(images, path.join(output, "images"), { recursive: true });
}

console.log("Static website copied to dist/");
