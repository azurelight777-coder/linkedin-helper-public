# Architecture

A modular pipeline driven by one config file. Each module reads the persona, performs its task, and writes to a configurable output surface.

## Data flow

```
persona.yaml
    |
    v
[modules read config]
    |
    v
session.restore() -> live LinkedIn session
    |
    +--> warmup.run()  --+
    +--> posts.run()    --+--> Claude API (voice + ranking)
    +--> connect.run()  --+
    +--> leads.run()    --+
    |
    v
output.write() -> Notion | Cloudflare | Slack | Email | Markdown
    |
    v
Human reviews and clicks
```

## Module contract

Each module exports `run(persona, session)` and returns a structured result:

```js
{
  module: "warmup",
  run_at: "2026-05-03T08:30:00Z",
  items: [
    {
      type: "comment_target",
      post_url: "https://linkedin.com/...",
      author: "Manu Jay",
      snippet: "...",
      relevance_score: 0.87,
      drafts: [
        { tone: "compliment", text: "..." },
        { tone: "question",   text: "..." },
        { tone: "value-add",  text: "..." }
      ]
    }
  ]
}
```

Output writers consume this contract regardless of source module.

## Why this shape

- **Persona is the only thing a user touches.** Modules and code stay stable.
- **Modules are independent.** Disable any without breaking others.
- **Output is swappable.** Notion for client work, Cloudflare for personal, Slack for teams.
- **Human-in-loop is structural, not optional.** No module sends actions to LinkedIn directly.

## Build phases

| Phase | What | Status |
|-------|------|--------|
| 0 | Repo skeleton + persona schema | Done |
| 1 | session/ login + cookie persistence | Done |
| 2 | warmup/ feed scrape + comment drafts + markdown/notion output | Done |
| 3 | Persona test paint (real voice samples, multi-day run) | Pending real persona file |
| 4 | connect/ target finding + note drafts | Done |
| 5 | posts/ twice-daily post drafts | Done |
| 6 | leads/ weekly B2B mining | Done |
| 7 | Cloudflare runner sketch + n8n workflow JSONs | Done (Cloudflare full code is Phase 7+ once real usage proves the pattern) |

## Runner vs output: two independent choices

The engine separates two concerns that are often tangled:

| Choice | What it is | Folder |
|--------|------------|--------|
| Runner | What schedules and executes the modules | `n8n/` or `cloudflare/` |
| Output | Where the daily review surface lives | set in `persona.yaml` under `output.surface` |

You can mix and match: n8n runner with Notion output, Cloudflare runner with Slack output, and so on. The bones support both runners equally; neither is wired up yet.

## Deployment shapes (examples)

- **Agency, paid n8n + Notion**: workflows imported from `n8n/workflows/`, output to client's Notion database.
- **Personal, Cloudflare + Cloudflare dashboard**: Worker on free tier, output to a Pages site you keep private.
- **Self-hosted n8n + Slack**: workflows on Oracle free tier, daily Slack message to your DMs.
