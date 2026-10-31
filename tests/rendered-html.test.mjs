import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${process.pid}-${Date.now()}-${pathname}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the LeskStudios landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>LeskStudios<\/title>/i);
  assert.match(html, /Playful ideas\./);
  assert.match(html, /Small studio, bright ideas/);
  assert.match(html, /Daily Math Puzzle/);
  assert.match(html, /Privacy Policy/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/i);
});

test("publishes the Daily Math Puzzle privacy policy", async () => {
  const response = await render("/privacy/daily-math-puzzle");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Daily Math Puzzle Privacy Policy/);
  assert.match(html, /Advertising and consent/);
  assert.match(html, /Google Mobile Ads/);
  assert.match(html, /Purchases/);
  assert.match(html, /Children/);
  assert.match(html, /byalnzck@gmail\.com/);
});

test("publishes the authorized AdMob seller declaration", async () => {
  const response = await render("/app-ads.txt");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/i);
  assert.equal(
    await response.text(),
    "google.com, pub-4334396774275864, DIRECT, f08c47fec0942fa0\n",
  );
});
