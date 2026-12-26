const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "dist");
const requiredFiles = ["index.html", "residential.html", "commercial.html", "helpful-advice.html", "news-insights.html", "privacy.html", "terms.html", "style.css", "script.js", "robots.txt", "sitemap.xml", "cf620845b11e4d6fab57f2b3899f4f3e.txt"];

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function parseStory(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const data = {};
  let currentField = null;
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-zA-Z_][\w-]*):\s*(.*)$/);
    if (field) {
      currentField = field[1];
      let value = field[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      if (value === "true") value = true;
      else if (value === "false") value = false;
      data[currentField] = value;
    } else if (currentField && /^\s+\S/.test(line) && typeof data[currentField] === "string") {
      // YAML folded plain scalars may wrap onto indented continuation lines.
      data[currentField] += " " + line.trim();
    }
  }
  data.body = match[2].trim();
  return data;
}

function inlineMarkdown(value) {
  let text = escapeHtml(value);
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  return text;
}

function renderMarkdown(markdown) {
  const lines = String(markdown || "").replace(/\r/g, "").split("\n");
  const html = [];
  let paragraph = [];
  let list = false;
  const flushParagraph = () => {
    if (paragraph.length) html.push("<p>" + paragraph.map(inlineMarkdown).join(" ") + "</p>");
    paragraph = [];
  };
  const closeList = () => { if (list) html.push("</ul>"); list = false; };
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) { flushParagraph(); closeList(); continue; }
    if (/^#{1,3}\s/.test(trimmed)) {
      flushParagraph(); closeList();
      const level = trimmed.match(/^#+/)[0].length + 1;
      html.push("<h" + level + ">" + inlineMarkdown(trimmed.replace(/^#{1,3}\s+/, "")) + "</h" + level + ">");
    } else if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      if (!list) { html.push("<ul>"); list = true; }
      html.push("<li>" + inlineMarkdown(trimmed.replace(/^[-*]\s+/, "")) + "</li>");
    } else if (/^>\s?/.test(trimmed)) {
      flushParagraph(); closeList();
      html.push("<blockquote>" + inlineMarkdown(trimmed.replace(/^>\s?/, "")) + "</blockquote>");
    } else if (/^---+$/.test(trimmed)) {
      flushParagraph(); closeList(); html.push("<hr>");
    } else {
      closeList(); paragraph.push(trimmed);
    }
  }
  flushParagraph(); closeList();
  return html.join("\n");
}

function slugFromFile(file) {
  return path.basename(file, ".md").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
}

function articlePage(story, slug, bodyHtml) {
  const title = escapeHtml(story.title || "STB News & Insights");
  const description = escapeHtml(story.description || "");
  const category = escapeHtml(story.category || "STB & Community");
  const date = escapeHtml(story.date || "");
  const image = story.image ? '<img class="article-hero-image" src="' + escapeHtml(story.image) + '" alt="' + escapeHtml(story.image_alt || "") + '">' : "";
  const source = story.source_url && /^https?:\/\//i.test(story.source_url)
    ? '<p class="article-source">Source: <a href="' + escapeHtml(story.source_url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(story.source_name || "Original source") + '</a></p>' : "";
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${description}"><meta name="theme-color" content="#17373c">
<meta property="og:type" content="article"><meta property="og:title" content="${title} | Super Task Busters"><meta property="og:description" content="${description}">
<link rel="canonical" href="https://supertaskbusters.com/news/${slug}/"><title>${title} | Super Task Busters</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&amp;family=Outfit:wght@400;500;600;700;800&amp;display=swap">
<link rel="stylesheet" href="/style.css"></head><body>
<nav class="nav"><div class="nav-inner container"><a class="brand brand-image" href="/index.html"><img src="/images/stb-wordmark.webp" alt="Super Task Busters" width="220" height="46"></a><ul class="nav-links"><li><a href="/residential.html">Residential</a></li><li><a href="/commercial.html">Commercial</a></li><li><a href="/index.html#how-it-works">How It Works</a></li><li><a href="/news-insights.html">News &amp; Insights</a></li><li><a class="nav-cta" href="/index.html#contact">Request Service</a></li></ul></div></nav>
<main class="stb-article-page"><header class="publication-hero"><div class="container"><a class="article-back" href="/news-insights.html">← Back to News &amp; Insights</a><p class="publication-kicker">${category}</p><h1>${title}</h1><p>${description}</p><p class="article-meta">${date} · ${escapeHtml(story.author || "Super Task Busters")}</p></div></header>
<article class="stb-article-content container">${image}<div class="article-prose">${bodyHtml}</div>${source}</article></main>
<footer class="footer"><div class="container footer-inner"><a class="footer-wordmark" href="/index.html"><img src="/images/stb-wordmark-white.webp" alt="Super Task Busters" width="640" height="132"></a><p>Property care, made easier. &nbsp; Your Tasks, Our Mission.</p><a href="#main">BACK TO TOP ↑</a></div><div class="container footer-bottom"><span>© <span id="year">2026</span> Super Task Busters. All rights reserved.</span><span>Integrity. Service. Relationships.</span></div></footer>
</body></html>`;
}

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Required website file is missing: ${file}`);
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of requiredFiles) fs.copyFileSync(path.join(root, file), path.join(output, file));

for (const folder of ["images", "admin"]) {
  const source = path.join(root, folder);
  if (fs.existsSync(source)) fs.cpSync(source, path.join(output, folder), { recursive: true });
}

const newsFolder = path.join(root, "content", "news");
const stories = fs.existsSync(newsFolder)
  ? fs.readdirSync(newsFolder).filter(name => name.endsWith(".md") && name !== "README.md").map(name => {
      const file = path.join(newsFolder, name);
      const story = parseStory(file);
      return story ? { ...story, slug: slugFromFile(name) } : null;
    }).filter(Boolean)
  : [];
stories.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

const cards = stories.length ? stories.map((story, index) => {
  const title = escapeHtml(story.title || "Untitled story");
  const description = escapeHtml(story.description || "");
  const category = escapeHtml(story.category || "STB & Community");
  const image = story.image ? '<img class="publication-story-image" src="' + escapeHtml(story.image) + '" alt="' + escapeHtml(story.image_alt || "") + '">' : '<div class="publication-story-placeholder" aria-hidden="true"></div>';
  return `<article class="publication-card ${index === 0 ? "publication-feature" : ""}" data-story-category="${category}">${image}<div class="publication-card-body"><span class="publication-category">${category}</span><h3>${title}</h3><p>${description}</p><a class="publication-link" href="/news/${story.slug}/">Read story →</a></div></article>`;
}).join("\n") : '<div class="publication-empty"><h3>Stories are on the way.</h3><p>Check back for property care guidance, seasonal updates, industry insights, and news from the STB community.</p></div>';

const latestSection = `<section class="publication-section"><div class="container"><div class="publication-heading"><div><span class="publication-overline">FROM THE STB TEAM</span><h2>Latest stories</h2></div><p>Updates and useful information from Super Task Busters.</p></div><div class="publication-grid">${cards}</div></div></section>`;
const categories = ["Property Care Guides", "Seasonal & Local Updates", "Industry Insights", "STB & Community"];
const categoryButtons = ['All stories', ...categories].map((category, index) => `<button type="button" class="publication-category-filter${index === 0 ? " is-active" : ""}" data-story-filter="${escapeHtml(category)}" aria-pressed="${index === 0 ? "true" : "false"}">${escapeHtml(category)}</button>`).join("");
const listingSection = `<section class="publication-article-list publication-explore"><div class="container"><div class="publication-heading"><div><span class="publication-overline">EXPLORE OUR STORIES</span></div><p>Choose a topic to narrow the stories below.</p></div><div class="publication-category-list" aria-label="Filter stories by category">${categoryButtons}</div><p class="publication-filter-empty" hidden>No stories are published in this category yet.</p></div></section>`;
const newsPath = path.join(output, "news-insights.html");
let newsHtml = fs.readFileSync(newsPath, "utf8");
const sectionStart = newsHtml.indexOf('<section class="publication-section">');
const sectionEnd = newsHtml.indexOf('<section class="publication-note">');
if (sectionStart === -1 || sectionEnd === -1 || sectionEnd <= sectionStart) throw new Error("Could not locate the News & Insights content sections.");
const contactSection = `<section class="publication-contact"><div class="container"><div><h2>Have a question?</h2><p>Want to learn more about a story or discuss a property need? Get in touch with Super Task Busters.</p></div><a class="btn btn-primary" href="index.html#contact">Contact STB</a></div></section>`;
newsHtml = newsHtml.slice(0, sectionStart) + listingSection + latestSection + contactSection + newsHtml.slice(newsHtml.indexOf("</section>", sectionEnd) + "</section>".length);
fs.writeFileSync(newsPath, newsHtml);

for (const story of stories) {
  const slug = story.slug;
  const bodyHtml = renderMarkdown(story.body);
  const folder = path.join(output, "news", slug);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), articlePage(story, slug, bodyHtml));
}

const sitemapPath = path.join(output, "sitemap.xml");
let sitemap = fs.readFileSync(sitemapPath, "utf8");
const entries = stories.map(story => `  <url><loc>https://supertaskbusters.com/news/${story.slug}/</loc><lastmod>${escapeHtml(story.date || "2026-12-26")}</lastmod><priority>0.6</priority></url>`).join("\n");
sitemap = sitemap.replace("</urlset>", (entries ? entries + "\n" : "") + "</urlset>");
fs.writeFileSync(sitemapPath, sitemap);

console.log(`Static website built to dist/ with ${stories.length} published STB stories.`);
