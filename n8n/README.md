# n8n runner

This is one of two supported runners. Pick this if you have an n8n instance (cloud, self-hosted, or paid plan).

## Status

Placeholder. Workflow JSONs are added in Phase 2 onwards as each module ships.

## Planned workflows

- `daily-warmup.json`: Cron 8:30am, runs warmup module, writes to configured output
- `daily-posts.json`: Cron 6am, generates the day's post drafts
- `weekly-leads.json`: Cron Mon 7am, runs lead miner

## How to import (once workflows exist)

1. Open your n8n instance
2. Workflows -> Import from File -> select the JSON
3. Set credentials (LinkedIn cookies path, Notion API key, Anthropic API key)
4. Activate

## When to choose this runner

- You already pay for n8n cloud, or self-host on Oracle / Hetzner / Railway
- You want a visual editor for workflow tweaks
- Your team includes non-coders who need to read or edit workflows
- You are deploying for a client

## When to choose the other runner

See `cloudflare/README.md` for the Cloudflare Workers option.
