# output/

Modular output writers. Modules produce the same intermediate JSON, output writers translate it for the chosen surface.

## Supported surfaces

- `notion.js`: Daily Notion page in a configured database
- `cloudflare.js`: POST to a Worker endpoint that renders a Pages dashboard
- `slack.js`: Daily Slack message via webhook
- `markdown.js`: Plain markdown file (useful for testing or local-only setups)
- `email.js`: Daily email digest

The active surface is set in the persona config under `output.surface`.

## Adding a new surface

1. Create `src/output/<name>.js` exporting `write(payload, persona)`
2. Add it to the `output.surface` enum in `config/persona.schema.yaml`
3. Document required config fields in this README

Output choice is independent of runner choice (n8n or Cloudflare). Any output writer works under any runner.
