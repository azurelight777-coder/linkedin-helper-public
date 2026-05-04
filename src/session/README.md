# session/

Handles LinkedIn authentication once and persists the session for headless reuse.

## Why a separate module

LinkedIn flags repeated logins as suspicious. The session module logs in once interactively (real browser), captures cookie state, saves it locally. All other modules import this saved state instead of logging in fresh.

## Files (Phase 1)

- `login.js`: Interactive first-time login. Opens a real Chrome, you log in, the cookies save.
- `restore.js`: Restores session from saved state. Used by every other module.
- `validate.js`: Checks if saved session is still alive, prompts re-login if not.

## Storage

Cookies live in `.sessions/<persona>.json` (gitignored).

## Runner-agnostic

The same session files work whether the runner is n8n or Cloudflare. The Cloudflare deployment uploads them to R2; n8n reads them from local disk.
