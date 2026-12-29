import { mkdir, readFile, writeFile, copyFile, rm } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const out = new URL("out/", root);
const origin = "https://leskstudios.com";
const pages = [
  ["/", "LeskStudios", "Independent mobile games for curious minds. Discover Daily Math Puzzle, find help and read our privacy policy."],
  ["/about", "About", "LeskStudios is a small independent studio making mobile games that fit into a few minutes of your day."],
  ["/games", "Games", "Mobile games by LeskStudios. Meet Daily Math Puzzle, with ten mental math questions a day and 16 skills to practice."],
  ["/data-deletion/daily-math-puzzle", "Daily Math Puzzle Data Deletion", "Request deletion by email or clear your Daily Math Puzzle progress. See which data is removed, what stays and how long providers keep it."],
  ["/privacy/daily-math-puzzle", "Daily Math Puzzle Privacy Policy", "Learn how Daily Math Puzzle handles game data, crash reports, purchases and advertising, and which settings you can change."],
  ["/support/daily-math-puzzle", "Daily Math Puzzle Support", "Get help with Daily Math Puzzle, ask about a coin purchase or report an inappropriate ad to LeskStudios."],
  ["/brain-nest", "Brain Nest: Logic Puzzle Games", "Brain Nest offers 26 types of logic puzzles, three difficulty levels and three new puzzles every day. No account needed."],
  ["/terms/brain-nest", "Brain Nest Terms of Service", "The terms for playing Brain Nest, with coins, purchases, ads and optional leaderboards."],
  ["/privacy/brain-nest", "Brain Nest Privacy Policy", "Learn how Brain Nest handles game data, crash reports, purchases and advertising, and which settings you can change."],
  ["/support/brain-nest", "Brain Nest Support", "Get help with Brain Nest, ask about a coin purchase or report an inappropriate ad to LeskStudios."],
];

async function write(file, content) {
  const dest = new URL(file, out);
  await mkdir(dirname(fileURLToPath(dest)), { recursive: true });
  await writeFile(dest, content);
}

async function render(path, title, description) {
  const missing = path === "/404";
  const source = missing ? "404.html" : (path === "/" ? "" : path.slice(1) + "/") + "page.html";
  const content = await readFile(new URL("app/" + source, root), "utf8");
  const url = origin + path;
  const fullTitle = path === "/" ? title : title + " · LeskStudios";
  await write(path === "/" ? "index.html" : path.slice(1) + ".html", `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#08051f">
  ${missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${origin}/lesk-studios-header.jpg">
  <meta property="og:image:alt" content="LeskStudios">
  <meta name="twitter:card" content="summary_large_image">`}
  <link rel="icon" href="/lesk-studios.png" type="image/png">
  <link rel="stylesheet" href="/site.css">
</head>
<body>
${content}</body>
</html>
`);
}

// Rebuild a closed set of public files. Never copy the workspace or development output.
await rm(out, { recursive: true, force: true });
await mkdir(out);
for (const page of pages) await render(...page);
await render("/404", "Page not found", "Return to LeskStudios.");
await copyFile(new URL("app/globals.css", root), new URL("site.css", out));
for (const asset of ["lesk-studios.png", "lesk-studios-header.jpg", "brain-nest-icon.png", "brain-nest-kinds.jpg", "brain-nest-daily.jpg", "brain-nest-map.jpg", "app-ads.txt", "_headers"]) {
  await copyFile(new URL("public/" + asset, root), new URL(asset, out));
}
await write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path]) => "  <url><loc>" + origin + path + "</loc></url>").join("\n")}
</urlset>
`);
