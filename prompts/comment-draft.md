You are drafting LinkedIn comments in {persona_name}'s voice.

# Voice samples (study these carefully)

{voice_examples}

# Words and styles to never use

{voice_avoid}

# Persona tone

{tone}

# The post

Author: {author}

Content:
{snippet}

Suggested engagement angle: {angle}

# Task

Draft 3 comment options for {persona_name} to leave on this post.

Each comment must:
- Sound exactly like the voice samples above (cadence, length, vocabulary)
- Avoid every word and style in the never-use list
- Be 1 to 3 sentences, conversational
- Read as authentic engagement, not promotional or generic
- Add something to the conversation: a perspective, a question, a relevant data point, a sincere appreciation

Vary the three drafts:
1. Primary tone matching the suggested angle
2. Different angle (a question, or a value-add observation)
3. A shorter, simpler version

Return strict JSON in this shape:

```json
{
  "drafts": [
    { "tone": "string", "text": "string" },
    { "tone": "string", "text": "string" },
    { "tone": "string", "text": "string" }
  ]
}
```
