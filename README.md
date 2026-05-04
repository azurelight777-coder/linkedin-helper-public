# LinkedIn Helper

A persona-agnostic LinkedIn growth engine. One config file describes a user, the engine handles the rest: feed warmup, post drafting, connection targeting, and B2B lead mining. All output flows to a daily review surface where a human approves each action.

## Why this exists

LinkedIn rewards consistent, thoughtful activity but punishes automation that crosses into the bot lane. The middle path is automation that does the prep and leaves the send human. This repo is that middle path, built so any individual or team can plug in their own persona file and run the engine.

## Architecture

Six modules, all driven by a single persona config:

- **session/**: Playwright login + cookie persistence
- **warmup/**: Daily feed scrape, relevance scoring, comment drafting
- **posts/**: Twice-daily post drafts written in the persona's voice
- **connect/**: Targeted connection finder with custom note drafts
- **leads/**: Weekly B2B prospect mining
- **output/**: Daily Notion page (swappable: Cloudflare dashboard, Slack, email)

## Runner choice

The engine is runner-agnostic. Pick one at deploy time:

- **n8n** (`n8n/`): visual workflows, good for any team that wants drag-and-drop tweaks. Cloud, self-hosted, or paid plan.
- **Cloudflare Workers** (`cloudflare/`): code-based, free tier, zero maintenance, good for personal use.

Both folders exist as peers. Modules in `src/` are platform-agnostic and work under either runner. Output surface (Notion, Slack, email, dashboard) is a separate choice configured in the persona file.

## Quickstart

1. Copy `config/persona.example.yaml` to `config/persona.<yourname>.yaml`
2. Fill in your details (or have an agent do it for you)
3. Run `npm install` and `npx playwright install chromium`
4. Authenticate once: `npm run session:login`
5. Schedule the engine in n8n or Cloudflare

Full setup: see `docs/setup.md`.

## Philosophy

- **Human-in-loop, always.** The engine prepares, you approve and click.
- **No mass-action features.** No auto-DMs, no bulk connection sending.
- **Persona-first.** Every output is shaped by the user's voice samples and goals.
- **Modular outputs.** Notion today, Cloudflare dashboard tomorrow.

## Status

| Phase | What | Status |
|-------|------|--------|
| 0 | Bones, schema, docs, runner placeholders | Done |
| 1 | Session manager (login, restore, validate) | Done |
| 2 | Warmup (scrape, score, draft 3 comments) | Done |
| 3 | Persona test paint | Pending real persona file |
| 4 | Connect (search, fit-score, draft 2 notes) | Done |
| 5 | Posts (twice-daily drafts in voice) | Done |
| 6 | Leads (weekly B2B mining + talking points) | Done |
| 7 | Cloudflare runner sketch + n8n workflow JSONs | Done |

## Quickstart

```bash
npm install
npx playwright install chromium
cp .env.example .env             # add ANTHROPIC_API_KEY
cp config/persona.example.yaml config/persona.<name>.yaml
# fill the persona file (voice samples, audience, targets)
npm run session:login -- <name>  # one-time, real browser
npm run daily -- <name>          # warmup + connect + posts
npm run leads -- <name>          # weekly B2B mining
```

Each module can also run standalone: `npm run warmup`, `npm run connect`, `npm run posts`, `npm run leads`.

## Outputs

Per persona, written to `output/<persona-slug>/<module>-YYYY-MM-DD.md` by default. Switch to Notion by setting `output.surface: notion` and `output.notion_database_id` in the persona file.

## License

MIT. See `LICENSE`.
