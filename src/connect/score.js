import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function scoreCandidates(candidates, persona) {
  if (!candidates.length) return [];

  const template = await loadPrompt('connection-fit');

  const candidatesBlock = candidates
    .map((c, i) => `---\nID: ${i}\nNAME: ${c.name}\nTITLE: ${c.title}\nLOCATION: ${c.location}\nSUMMARY: ${c.summary}`)
    .join('\n');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    bio: persona.persona.bio_short,
    goals: persona.goals.primary,
    target_titles: persona.connection_targets.titles,
    target_industries: persona.connection_targets.industries,
    target_geo: persona.connection_targets.geo,
    candidates: candidatesBlock,
  });

  const response = await ask({
    system: 'You score LinkedIn connection candidates for fit. Return strict JSON.',
    user,
    maxTokens: 3000,
  });

  const scores = extractJSON(response);

  return candidates
    .map((c, i) => ({ ...c, ...(scores.find(s => s.id === i) || { fit_score: 0 }) }))
    .filter(c => c.fit_score >= 0.5)
    .sort((a, b) => b.fit_score - a.fit_score);
}
