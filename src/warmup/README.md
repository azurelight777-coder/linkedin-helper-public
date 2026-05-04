# warmup/

Daily feed scrape and comment drafting. The core warmup ritual.

## Behaviour

1. Restore session from `session/`
2. Open LinkedIn home feed
3. Scrape top 20 to 30 posts: author, snippet, post URL, engagement counts
4. Filter out anything matching `content_interests.skip`
5. Score each remaining post by relevance to `content_interests.engage_with`
6. Send top 5 to Claude with the persona's voice samples
7. Receive 3 comment drafts per post (compliment, question, value-add)
8. Output to the configured surface

## Why three drafts

Different post types call for different responses. One might want a celebration, another a thoughtful question, a third a value-add insight. Three options keep the comments authentic without burning the user's time.

## Phase

Built in Phase 2.
