# connect/

Daily connection target finding.

## Behaviour

1. Use LinkedIn search filtered by `connection_targets.titles`, `industries`, `geo`
2. Apply behavioural signals where possible (recent posts, engagement)
3. Score 5 to 10 candidates, output top 2 to 3 with personalised note drafts
4. Human reviews and clicks send

Note drafts use a recent-post hook where available so messages feel prompted, not blasted.

## Phase

Built in Phase 4.
