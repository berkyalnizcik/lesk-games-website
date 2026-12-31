import assert from "node:assert/strict";
import test from "node:test";

import { readFile, readdir } from "node:fs/promises";

const root = new URL("../out/", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");
const page = path => read(path === "/" ? "index.html" : path.slice(1) + ".html");

test("renders the LeskStudios landing page", async () => {
  const html = await page("/");
  assert.match(html, /<title>LeskStudios<\/title>/i);
  assert.match(html, /Playful ideas\./);
  assert.match(html, /Daily Math Puzzle/);
  assert.match(html, /Privacy Policy/);
  assert.match(html, /href="\/support\/daily-math-puzzle"/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/i);
});

test("gives About and Games their own addresses", async () => {
  assert.match(await page("/about"), /<h1>Small studio, bright ideas<\/h1>/);
  assert.match(await page("/games"), /<h2>Daily Math Puzzle<\/h2>/);
  for (const path of ["/", "/about", "/games"]) {
    const html = await page(path);
    assert.doesNotMatch(html, /href="[^"]*#/, path + " must link to pages, not to sections");
    assert.match(html, /class="nav-link" href="\/about"/);
    assert.match(html, /class="nav-link" href="\/games"/);
    if (path !== "/") assert.ok(html.includes(`href="${path}" aria-current="page"`));
  }
});

test("publishes the Daily Math Puzzle privacy policy", async () => {
  const html = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(html, /Daily Math Puzzle Privacy Policy/);
  assert.match(html, /Advertising and consent/);
  assert.match(html, /Google Mobile Ads/);
  assert.match(html, /Purchases/);
  assert.match(html, /Unity In-App Purchasing/);
  assert.match(html, /duplicate transactions/);
  assert.match(html, /estimate your country from your IP address/);
  assert.match(html, /even if you decline personalized ads/);
  assert.match(html, /href="https:\/\/docs\.unity\.com\/en-us\/iap\/privacy-and-consent\/overview"/);
  assert.match(html, /purchase-delivery record, age settings, language and crash reporting preference/);
  assert.match(html, /Children/);
  assert.match(html, /under 13, 13–15, 16–17 or 18 and over/);
  assert.match(html, /skips the advertising consent form/);
  assert.match(html, /href="\/support\/daily-math-puzzle#report-ad"/);
  assert.match(html, /byalnzck@gmail\.com/);
});

test("connects privacy choices and deletion to platform age protections", async () => {
  const html = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  const deletion = (await page("/data-deletion/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(html, /href="#choices"/);
  const choices = html.match(/<h2 id="choices">(.+?)<\/ul>/)?.[1] ?? "";
  assert.match(choices, /Ad Privacy Options/);
  assert.match(choices, /href="\/data-deletion\/daily-math-puzzle"/);
  assert.match(html, /id="age-groups".*Google Play Age Signals.*Declared Age Range/);
  assert.match(html, /protections for the younger group/);
  assert.match(html, /keeps the last age group.*check no longer applies/);
  assert.match(deletion, /reset also keeps any age group supplied by Google Play or iOS/);
  assert.match(deletion, /href="\/privacy\/daily-math-puzzle#age-groups"/);
});

test("explains age checks, the timeout and how a late reply changes services", async () => {
  const policy = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  const support = (await page("/support/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(policy, /saves only the resulting age group on this device/);
  assert.match(policy, /store stays silent for five seconds.*previously saved store age group/);
  assert.match(policy, /A late answer still applies/);
  assert.match(policy, /store’s age group is younger.*does not request ads/);
  assert.match(policy, /later reports an age group under 16, reporting stops/);
  assert.match(support, /store reports a younger age group.*stops requesting ads/);
  assert.match(support, /href="\/privacy\/daily-math-puzzle#age-groups"/);
});

test("explains age restrictions, control and retention for crash reports", async () => {
  const html = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  const section = html.match(/<h2 id="crash-reports">(.+?)<h2>/)?.[1] ?? "";
  assert.match(section, /Google Firebase Crashlytics/);
  assert.match(section, /on by default.*16 or older/);
  assert.match(section, /does not start before the game has an age choice or for players under 16/);
  assert.match(section, /stack traces.*device model.*installation and session identifiers/);
  assert.match(section, /handled error.*error type and selected method names.*leaves out the original message and file paths/);
  assert.match(section, /turn off .*Crash Reports.*Settings.*reopen the game/);
  assert.match(section, /starts deleting.*after 90 days/);
  assert.ok(section.includes('href="https://firebase.google.com/support/privacy"'));
});

test("describes the reward record retained after a Daily Math Puzzle reset on both pages", async () => {
  const policy = await page("/privacy/daily-math-puzzle");
  const deletion = await page("/data-deletion/daily-math-puzzle");
  assert.ok(policy.includes('href="/data-deletion/daily-math-puzzle#device"'));
  assert.ok(deletion.includes('id="device"'));
  for (const html of [policy, deletion]) {
    const text = html.replace(/\s+/g, " ");
    assert.match(text, /rewarded days, daily tasks, weeks and achievements, your best star count for each stage and your highest level/);
    assert.match(text, /record stays on your device after a reset/);
    assert.match(text, /same coins twice/);
  }
});

test("explains the platform and age limits for ad personalization", async () => {
  const text = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(text, /disables personalized ads on iOS and for players under 18 on Android/);
  assert.match(text, /Ad Privacy Options.*supported US states.*opt out of the sale or sharing/);
});

test("explains when the store connects and when a parent check appears", async () => {
  const policy = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(policy, /only after you choose an age group or the game finds a saved age choice/);
  assert.match(policy, /under 13, the same check appears before buying coins, opening the ad report page or visiting this privacy policy/);
  assert.doesNotMatch(policy, /At startup, the game uses Unity In-App Purchasing/);
  const support = (await page("/support/daily-math-puzzle")).replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
  assert.match(support, /Settings, choose About Ads and tap Report an Ad/);
  assert.match(support, /Players under 13 will see a parent or guardian check first/);
});

test("explains Daily Puzzle privacy choices and retention", async () => {
  const html = (await page("/privacy/daily-math-puzzle")).replace(/\s+/g, " ");
  assert.match(html, /up to 400 calendar entries/);
  assert.match(html, /Android or iCloud backup/);
  assert.match(html, /analytics consent choices to denied/);
  assert.match(html, /advertising identifier \(IDFA\)/);
  assert.match(html, /sharing and reminders<\/h2> <p> [^<]*age group of 13 or older/);
  assert.match(html, /share menu[^<]*does not include your username/);
  assert.match(html, /schedules reminders on your device[^<]*one notification per day for up to seven days at a time/);
  assert.match(html, /Remove All Data<\/strong>[^<]*cancels scheduled reminders/);
});

test("offers help and a direct way to report an inappropriate ad", async () => {
  const html = await page("/support/daily-math-puzzle");
  assert.match(html, /Daily Math Puzzle Support/);
  assert.match(html, /Missing coins or progress/);
  assert.match(html, /href="#report-ad"/);
  assert.match(html, /id="report-ad"/);
  assert.match(html, /Report an inappropriate ad/);
  assert.match(html, /How ads are selected/);
  assert.match(html, /parent or guardian/);
  assert.match(html, /href="mailto:byalnzck@gmail\.com\?subject=Daily%20Math%20Puzzle%20ad%20report"/);
  assert.match(html, /href="\/privacy\/daily-math-puzzle"/);
});

test("links to an accessible deletion route with no sign-in or app required", async () => {
  const path = "/data-deletion/daily-math-puzzle";
  for (const section of ["privacy", "support"]) {
    assert.ok((await page("/" + section + "/daily-math-puzzle")).includes('href="' + path + '"'));
  }
  const html = (await page(path)).replace(/\s+/g, " ");
  assert.match(html, /<title>Daily Math Puzzle Data Deletion/);
  assert.match(html, /mailto:byalnzck@gmail\.com\?subject=Daily%20Math%20Puzzle%20data%20deletion/);
  assert.match(html, /parent or guardian/);
  assert.match(html, /uninstalled the game/);
  assert.match(html, /Settings<\/strong>.*Remove All Data<\/strong>.*Remove Data<\/strong>/);
  assert.match(html, /coins, purchase delivery record, age group, language and crash reporting preference/);
  assert.match(html, /lose your coins permanently/);
  assert.match(html, /Gmail Trash.*up to 30 days/);
  assert.match(html, /service logs for 30 days/);
  assert.match(html, /Crashlytics.*after 90 days/);
  assert.doesNotMatch(html, /Brain Nest|brain-nest/);
});

test("gives Brain Nest its own privacy policy and support page", async () => {
  const policy = (await page("/privacy/brain-nest")).replace(/\s+/g, " ");
  const support = (await page("/support/brain-nest")).replace(/\s+/g, " ");
  for (const html of [policy, support]) assert.doesNotMatch(html, /Daily Math|daily-math-puzzle|Remove All Data|username/);
  assert.match(policy, /<title>Brain Nest Privacy Policy/);
  assert.match(policy, /does not start before the game has an age choice or for players under 16/);
  assert.match(policy, /id="leaderboards"/);
  assert.match(policy, /under 13, 13–15, 16–17 or 18 and over/);
  assert.match(policy, /href="\/support\/brain-nest#report-ad"/);
  assert.match(support, /id="report-ad"/);
  assert.match(support, /subject=Brain%20Nest%20ad%20report/);
  assert.match(await page("/games"), /<h2>Brain Nest<\/h2>/);
});

test("describes Brain Nest and links its own policy, terms and support", async () => {
  const home = (await page("/brain-nest")).replace(/\s+/g, " ");
  const terms = (await page("/terms/brain-nest")).replace(/\s+/g, " ");
  for (const html of [home, terms]) assert.doesNotMatch(html, /Daily Math|daily-math-puzzle/);
  // Google wants the description and these links on the home page of the consent screen.
  assert.match(home, /<title>Brain Nest: Logic Puzzle Games/);
  assert.match(home, /26 types of logic puzzles/);
  assert.match(home, /uses the sign-in only for these leaderboards/);
  for (const path of ["privacy", "terms", "support"]) assert.ok(home.includes(`href="/${path}/brain-nest"`), path);
  assert.match(terms, /Coins have no cash value/);
  assert.match(terms, /statutory rights as a consumer are not affected/);
  assert.match(await page("/games"), /href="\/brain-nest"/);
});

test("explains what happens with a Play Games sign-in and how scores are deleted", async () => {
  const policy = (await page("/privacy/brain-nest")).replace(/\s+/g, " ");
  assert.match(policy, /stores only a one-way fingerprint of this ID on your device/);
  const section = policy.match(/<h2 id="delete-scores">(.+?)<h2>/)?.[1] ?? "";
  assert.match(section, /<strong>Settings<\/strong>, <strong>Privacy<\/strong>, <strong>Leaderboards<\/strong>/);
  assert.match(section, /setting off before deleting your scores/);
  assert.match(section, /can make a deleted score reappear/);
  assert.ok(section.includes('href="https://support.google.com/googleplay/answer/9130646?hl=en"'));
  assert.ok(section.includes('href="https://www.apple.com/legal/privacy/data/en/game-center/"'));
  assert.match(section, /does not remove scores held by Google or Apple/);
});

test("publishes the authorized AdMob seller declaration", async () => {
  assert.equal(
    await read("app-ads.txt"),
    "google.com, pub-4334396774275864, DIRECT, f08c47fec0942fa0\n",
  );
});

test("ships only the static site and safe Cloudflare configuration", async () => {
  const files = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile()).map(entry => entry.name).sort();
  assert.deepEqual(files, [
    "404.html", "_headers", "about.html", "app-ads.txt", "brain-nest-daily.jpg",
    "brain-nest-icon.png", "brain-nest-kinds.jpg", "brain-nest-map.jpg",
    "brain-nest.html", "brain-nest.html", "brain-nest.html", "brain-nest.html",
    "daily-math-puzzle.html", "daily-math-puzzle.html", "daily-math-puzzle.html", "games.html", "index.html", "lesk-studios-header.jpg",
    "lesk-studios.png", "robots.txt", "site.css", "sitemap.xml",
  ]);
  const headers = await read("_headers");
  for (const directive of [
    "default-src 'none'", "frame-ancestors 'none'", "base-uri 'none'",
    "form-action 'none'", "X-Content-Type-Options: nosniff",
    "Strict-Transport-Security: max-age=", "Referrer-Policy: no-referrer",
  ]) assert.ok(headers.includes(directive), directive);
  assert.doesNotMatch(headers, /unsafe-inline|unsafe-eval/);
  // Cloudflare email obfuscation would inject a script that CSP deliberately blocks.
  assert.match(headers, /Cache-Control: .*no-transform/);
  assert.match(await read("robots.txt"), /^Allow: \/$/m);
  assert.doesNotMatch(await read("site.css"), /@import|url\(/);
});

test("all links and anchors resolve without scripting or third-party assets", async () => {
  const origin = "https://leskstudios.com";
  const sitemap = await read("sitemap.xml");
  for (const path of ["/", "/about", "/games", "/data-deletion/daily-math-puzzle", "/privacy/daily-math-puzzle", "/support/daily-math-puzzle", "/brain-nest", "/terms/brain-nest", "/privacy/brain-nest", "/support/brain-nest", "/404"]) {
    const html = await page(path);
    assert.doesNotMatch(html, /chatgpt\.site|leskgames|<script|<form|<iframe|\s(?:style|on\w+)=/i);
    assert.equal(html.match(/<h1>/g)?.length, 1);
    if (path === "/404") assert.match(html, /content="noindex"/);
    else {
      assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'));
      assert.ok(sitemap.includes("<loc>" + origin + path + "</loc>"));
    }
    for (const [, tag, raw] of html.matchAll(/<(a|link|img)\s[^>]*?(?:href|src)="([^"]+)"/g)) {
      const url = new URL(raw, origin + path);
      if (url.origin !== origin) {
        assert.equal(tag, "a");
        assert.match(raw, /^(https:\/\/|mailto:byalnzck@gmail\.com)/);
      } else if (tag === "a") {
        const dest = await page(url.pathname);
        if (url.hash) assert.ok(dest.includes('id="' + url.hash.slice(1) + '"'), raw);
      } else if (url.pathname.includes(".")) {
        await readFile(new URL(url.pathname.slice(1), root));
      }
    }
  }
});
