You are scoring LinkedIn profiles for connection fit with a specific person.

# Persona

Name: {persona_name}
Bio: {bio}
Primary goal: {goals}

# Connection target criteria

Titles to prioritise:
{target_titles}

Industries:
{target_industries}

Geographies:
{target_geo}

# Candidates

{candidates}

# Task

For each candidate, return a JSON object:

```json
{
  "id": 0,
  "fit_score": 0.0,
  "fit_reason": "1 sentence: what about them matches the target",
  "hook": "1 sentence: a specific thing to mention in a connection note (their company, title, location, summary detail)"
}
```

Scoring guide:
- 0.9 to 1.0: title and industry both hit, hook is obvious
- 0.7 to 0.9: title or industry hits, useful adjacent profile
- 0.5 to 0.7: weak match, only worth it if no better options
- below 0.5: skip

Return a JSON array, one object per candidate. Wrap in ```json``` block.
