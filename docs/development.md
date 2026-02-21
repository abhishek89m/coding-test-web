# Development

## Requirements

- Node.js `>=20.0.0` (project runs on Node 20 in CI).
- npm.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

## Quality checks

```bash
npm run lint
npm test
npm run test:e2e
npm run test:e2e:prod
npm run build
```

## Notes

- E2E tests use Playwright with an isolated local web server (no server reuse).
- Optional: set `PLAYWRIGHT_PORT` to override the default test port (`4173`).
