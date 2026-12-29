import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const base = "https://leskstudios.com";
const files = [
  ["/", "index.html", "text/html"],
  ["/about", "about.html", "text/html"],
  ["/games", "games.html", "text/html"],
  ["/data-deletion/daily-math-puzzle", "data-deletion/daily-math-puzzle.html", "text/html"],
  ["/privacy/daily-math-puzzle", "privacy/daily-math-puzzle.html", "text/html"],
  ["/support/daily-math-puzzle", "support/daily-math-puzzle.html", "text/html"],
  ["/privacy/brain-nest", "privacy/brain-nest.html", "text/html"],
  ["/support/brain-nest", "support/brain-nest.html", "text/html"],
  ["/brain-nest", "brain-nest.html", "text/html"],
  ["/terms/brain-nest", "terms/brain-nest.html", "text/html"],
  ["/brain-nest-icon.png", "brain-nest-icon.png", "image/png"],
  ["/brain-nest-kinds.jpg", "brain-nest-kinds.jpg", "image/jpeg"],
  ["/brain-nest-daily.jpg", "brain-nest-daily.jpg", "image/jpeg"],
  ["/brain-nest-map.jpg", "brain-nest-map.jpg", "image/jpeg"],
  ["/app-ads.txt", "app-ads.txt", "text/plain"],
  ["/site.css", "site.css", "text/css"],
  ["/robots.txt", "robots.txt", "text/plain"],
  ["/sitemap.xml", "sitemap.xml", "application/xml"],
  ["/lesk-studios.png", "lesk-studios.png", "image/png"],
  ["/lesk-studios-header.jpg", "lesk-studios-header.jpg", "image/jpeg"],
  ["/page-not-found", "404.html", "text/html", 404],
];

function get(url) {
  return fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000) });
}

for (const [path, file, type, status = 200] of files) {
  test("public content matches build at " + path, async () => {
    const response = await get(base + path);
    assert.equal(response.status, status);
    assert.equal(response.headers.get("content-type")?.split(";")[0], type);
    assert.match(response.headers.get("content-security-policy") ?? "", /default-src 'none'/);
    assert.match(response.headers.get("strict-transport-security") ?? "", /max-age=[1-9]/);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    const expected = await readFile(new URL("../out/" + file, import.meta.url));
    const body = Buffer.from(await response.arrayBuffer());
    assert.ok(expected.equals(body), "Cloudflare returned different content for " + path);
  });
}

for (const from of ["http://leskstudios.com", "https://www.leskstudios.com"]) {
  test("permanent redirect preserves path and query for " + from, async () => {
    const path = "/support/daily-math-puzzle?check=1";
    const response = await get(from + path);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("location"), base + path);
    await response.body?.cancel();
  });
}
