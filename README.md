# LeskStudios website

The studio site at https://leskstudios.com serves Daily Math Puzzle support,
privacy information and the AdMob seller declaration. It uses plain HTML and
CSS. There is no client script, application server, form, database or dependency
installation. The previous Sites project ID is retained only as historical metadata.

## Build and test

Using Node.js 22.13 or later, run the following from the repository root.

    node build/site.mjs
    node --test tests/*.test.mjs

The build recreates the ignored out/ directory using a fixed list of pages
and public files. Edit the HTML in app/, the shared head in build/site.mjs
and the rules in public/. Keep the publisher line in public/app-ads.txt
in sync with AdMob. Before releasing a game version, compare the policy with
the final build's actual ad, age, purchase and local deletion behavior.

## Cloudflare

Deploy only the contents of out/ to the leskstudios Pages project via
Cloudflare’s direct upload. Include _headers. Keep no-transform so Cloudflare leaves the script-free\ncontact links intact. A Git push alone
does not deploy the site. Keep the apex and www attached as custom domains.
Configure the www-to-apex redirect as a Cloudflare zone rule, preserving\npaths and query strings. Verify HTTPS, the www redirect, a 404 response for unknown URLs, and these
public paths after each deployment.

- /
- /privacy/daily-math-puzzle
- /support/daily-math-puzzle#report-ad
- /app-ads.txt
- /robots.txt
- /sitemap.xml

Keep the store website and marketing URLs at the HTTPS root so that the
AdMob crawler can find app-ads.txt. Use the full privacy and support paths
in their respective store fields.
