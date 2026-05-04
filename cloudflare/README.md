# Cloudflare runner

This is one of two supported runners. Pick this if you want a free, zero-maintenance deploy.

## Status

Sketch only. Worker code is wired in Phase 7 once we know which browser-host pattern to commit to.

## Why a sketch and not full code

Cloudflare Workers cannot run Playwright directly: the Workers runtime has no headless Chrome. The Helper engine needs a real browser to scrape LinkedIn. Two viable patterns:

### Pattern A: Cloudflare Browser Rendering API
Cloudflare's managed Playwright endpoint. Looks like Playwright code on your end, runs on their infrastructure. Cheap (free tier covers daily runs), simplest to deploy.

```js
import puppeteer from '@cloudflare/puppeteer';

export default {
  async scheduled(event, env, ctx) {
    const browser = await puppeteer.launch(env.BROWSER);
    const page = await browser.newPage();
    // ... session restore, scrape, etc.
  }
}
```

Pros: one runtime, no extra hosts to maintain, scales to zero.
Cons: paid feature past the free quota (currently 10 minutes/day free, then ~$0.09/hour).

### Pattern B: External browser host
Run Playwright on a tiny VPS or Browserless.io, expose an HTTP endpoint, Worker calls it.

Pros: full Playwright API, no Cloudflare-specific quirks.
Cons: another service to babysit (defeats half the point of choosing Cloudflare).

## Recommendation

**Pick Pattern A** when wiring this. Free tier is generous for once-a-day-per-persona usage. Falls back to paid only at scale.

## Planned shape (Phase 7)

```
cloudflare/
├── README.md (this file)
├── worker/
│   ├── index.js          # cron handlers for warmup, connect, posts, leads
│   ├── wrangler.toml     # bindings: BROWSER, D1 (state), R2 (sessions), KV (config)
│   └── package.json
└── dashboard/
    ├── index.html        # rendered daily view if persona output.surface = cloudflare
    └── _routes.json
```

## Storage choices

- **R2**: persona session cookies (encrypted). Replaces local `.sessions/` dir.
- **D1**: run history, output payloads (so dashboard can render past days).
- **KV**: persona configs (alternative to local YAML for users who want web UI).

## How the Worker handles sessions

Cookie sets are written to R2 by an interactive login script run from a developer machine (one time). The Worker reads them at run time. Refresh policy: a `session:check` cron pings the cookie weekly and emails the persona owner if expired.

## Scheduling

`wrangler.toml` cron triggers. Same cadences as the n8n workflows:

```toml
[[triggers.crons]]
cron = "30 8 * * *"     # daily warmup
[[triggers.crons]]
cron = "0 9 * * *"      # daily connect
[[triggers.crons]]
cron = "0 6,14 * * *"   # twice-daily posts
[[triggers.crons]]
cron = "0 7 * * 1"      # weekly leads
```
