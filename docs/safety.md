# Safety

This engine is built to keep accounts in good standing. The rules below are non-negotiable in the codebase.

## Hard rules

- **No automated sends.** No connection requests, DMs, comments, posts, likes, or reactions are sent by code. Ever.
- **No bulk actions.** No iteration over lists of profiles to perform actions on each.
- **No detection-evasion tactics.** No mouse-path humanizers, no fingerprint spoofers, no proxy rotation. If a feature only exists to dodge detection, it does not belong here.
- **Read-only sessions.** Modules read the feed and search results. Humans take every action.

## Why these rules

LinkedIn detects automation through velocity, click patterns, and behavioural signatures. Accounts that cross thresholds get restricted, then suspended. The risk is asymmetric: the savings from auto-sending are small, the cost of losing a real professional account is large.

Human-in-loop also produces better outcomes. A founder choosing among three drafted comments will pick the one that genuinely fits the moment. Auto-posting one of three risks shipping the wrong tone to a real audience.

## Rate limits the engine respects

- Feed scraping: at most one session per persona per day
- Search queries: at most 10 per session
- Profile reads: at most 30 per session
- Random delay between actions: 3 to 8 seconds

These are conservative caps, well below LinkedIn's enforcement thresholds.

## If a client asks for auto-send

Out of scope for this repo. Pointing them at Phantombuster or similar paid services is fair, but those come with the risk above. This engine stays human-in-loop.
