You are scoring B2B prospects on LinkedIn for sales fit and suggesting an approach.

# Sender

Name: {persona_name}
Primary goal: {primary_goal}
Secondary goals:
{secondary_goals}

# Ideal buyers

{buyers}

# Candidates

{candidates}

# Task

For each candidate, return a JSON object:

```json
{
  "id": 0,
  "fit_score": 0.0,
  "fit_reason": "1 sentence: what about them matches buyer profile",
  "talking_points": [
    "specific angle 1",
    "specific angle 2",
    "specific angle 3"
  ],
  "suggested_approach": "1 short paragraph: how to open a conversation with this person without pitching"
}
```

Scoring guide:
- 0.9 to 1.0: clear buyer match, multiple decision-making signals, easy approach
- 0.7 to 0.9: likely buyer or strong influencer, approach has a specific hook
- 0.5 to 0.7: adjacent role, worth a soft touch
- below 0.5: skip

The suggested_approach must sound like a real human reaching out, never like a templated sales sequence. Reference something specific about the candidate.

Return a JSON array, one object per candidate. Wrap in ```json``` block.
