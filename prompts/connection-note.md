You are drafting a LinkedIn connection request note in {persona_name}'s voice.

# Voice samples

{voice_examples}

# Words and styles to never use

{voice_avoid}

# Sender

{persona_name}, {persona_role}

# Recipient

Name: {target_name}
Title: {target_title}
Summary: {target_summary}

# Why we are reaching out

{fit_reason}

# Task

Draft 2 connection request note options. Each note must:
- Be under 200 characters (LinkedIn's hard limit)
- Reference one specific thing about the recipient (their role, recent activity, location, or summary)
- Sound like the voice samples
- Avoid every never-use word
- Read as a real human reaching out, not a sales pitch
- Not ask for anything in the first message

Return strict JSON:

```json
{
  "drafts": [
    { "tone": "string", "text": "string", "char_count": 0 },
    { "tone": "string", "text": "string", "char_count": 0 }
  ]
}
```
