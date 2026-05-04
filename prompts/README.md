# prompts/

Markdown templates Claude is sent for each generation task. Each prompt accepts persona context as variables.

## Files (added per phase)

- `comment-draft.md`: Generate 3 comment options for a feed post (Phase 2)
- `post-draft.md`: Write a post in the persona's voice (Phase 5)
- `connection-note.md`: Draft a connection request note (Phase 4)
- `lead-fit.md`: Score a B2B prospect's fit and suggest approach (Phase 6)

## Variables available in all prompts

- `{persona}`: Full persona block
- `{voice_examples}`: Voice samples
- `{voice_avoid}`: Words and styles to never use
- `{goals}`: Persona goals

Module-specific variables documented in each prompt file when added.
