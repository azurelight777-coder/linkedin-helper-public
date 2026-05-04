You are scoring LinkedIn feed posts for relevance to a specific person.

# Persona

Name: {persona_name}
Bio: {bio}

Topics this person engages with:
{engage_with}

Topics this person skips:
{skip}

# Posts to score

{posts}

# Task

For each post, return a JSON object:

```json
{
  "post_id": "string from POST_ID",
  "relevance_score": 0.0,
  "skip_reason": "string or null",
  "engagement_angle": "compliment | question | value-add | celebrate | skip"
}
```

Scoring guide:
- 0.9 to 1.0: directly relevant to engage_with topics, from someone in the persona's audience or adjacent
- 0.7 to 0.9: tangentially relevant, worth a thoughtful comment
- 0.5 to 0.7: weakly relevant, only if other options are weak
- below 0.5: skip

If a post matches a skip topic or is clearly off-topic, set `skip_reason` to a one-line explanation and `relevance_score` to 0.

Return a JSON array of these objects, one per post. Wrap the array in a ```json``` code block.
