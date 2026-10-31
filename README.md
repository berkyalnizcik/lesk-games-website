# LeskStudios Website

Public website for LeskStudios and the privacy-policy host for published mobile
games.

## Public routes

- `/` — LeskStudios studio page
- `/privacy/daily-math-puzzle` — Daily Math Puzzle privacy policy

## Local development

Requires Node.js 22.13 or newer and pnpm.

```bash
pnpm install
pnpm run dev
```

## Validation

```bash
pnpm run test
pnpm run lint
```

The site is deployed with OpenAI Sites. Its opaque project ID and resource
bindings are stored in `.openai/hosting.json`.
