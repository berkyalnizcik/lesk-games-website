# LeskStudios website

The studio site at https://leskstudios.com serves Daily Math Puzzle support,
privacy information and the AdMob seller declaration. It uses plain HTML and
CSS. There is no client script, application server, form, database or dependency
installation. The previous Sites project ID is retained only as historical metadata.

## Build and test

Using Node.js 22.13 or later, run the following from the repository root.

    node build/site.mjs
    node --test tests/rendered-html.test.mjs

The build recreates the ignored out/ directory using a fixed list of pages
and public files. Edit the HTML in app/, the shared head in build/site.mjs
and the rules in public/. Keep the publisher line in public/app-ads.txt
in sync with AdMob. Before releasing a game version, compare the policy with
the final build's actual ad, age, purchase and local deletion behavior.

Menu items are real pages (`/about`, `/games`), never `/#section` links. Keep the
`#report-ad` and `#crash-reports` anchors: the game and the store forms open them.

## Cloudflare

Deploy only the contents of `out/` to the **leskstudios** Pages project with
Cloudflare Direct Upload. Include `_headers`. Keep `no-transform` to preserve
the email links without injecting a script. Publishing and pushing to GitHub
are separate steps.

Attach both leskstudios.com and www.leskstudios.com to Pages. In the zone,
keep the 301 redirect from `https://www.leskstudios.com/*` to
`https://leskstudios.com/${1}` with query string preservation enabled.

After the deployment, check the public URLs, content, headers, 404 status and
redirects against a fresh local build.

    node build/site.mjs
    node --test tests/live.test.mjs

The live checks require internet access. The default test command stays offline.

Keep the store website and marketing URLs at the HTTPS root so that the
AdMob crawler can find app-ads.txt. Use the full privacy and support paths
in their respective store fields.
