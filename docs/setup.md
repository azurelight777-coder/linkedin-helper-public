# Setup

## Prerequisites

- Node 20+
- A LinkedIn account
- Anthropic (Claude) API key
- Notion API key + database (or alternative output surface)
- Either: n8n instance OR Cloudflare account

## Install

```bash
git clone <your-repo-url>
cd linkedin-helper
npm install
npx playwright install chromium
```

## Configure

1. Copy the example config and rename:
   ```bash
   cp config/persona.example.yaml config/persona.<yourname>.yaml
   ```
2. Fill in every field. The schema in `config/persona.schema.yaml` documents each.
3. Add API keys to `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   NOTION_API_KEY=secret_...
   NOTION_DATABASE_ID=...
   LINKEDIN_PERSONA=yourname
   ```

## First-time login

```bash
npm run session:login
```

A real Chrome window opens. Log in to LinkedIn manually, handling 2FA if prompted. The session saves to `.sessions/<persona>.json` and is reused by all later runs.

## Pick a runner

The engine runs under either n8n or Cloudflare Workers. Pick one.

### Option A: n8n
- See `n8n/README.md` for import instructions
- Workflow JSONs are added in Phase 2 onwards as modules ship
- Best for teams, clients, or anyone who wants visual editing

### Option B: Cloudflare Workers
- See `cloudflare/README.md` for deploy instructions
- Worker code is added in Phase 2 onwards as modules ship
- Best for personal use, free tier, zero maintenance

## Daily ritual after setup

1. Open your Notion daily page (or whichever surface)
2. 10 minutes warmup: pick comments, paste them on LinkedIn manually
3. 2-3 connection requests: review notes, click send
4. Approve or edit the day's post drafts and post manually

The engine never sends. You stay in the click.
