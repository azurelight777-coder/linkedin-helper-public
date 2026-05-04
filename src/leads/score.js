import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function scoreLeads(candidates, persona) {
  if (!candidates.length) return [];

  const template = await loadPrompt('lead-fit');

  const candidatesBlock = candidates
    .map((c, i) => `---\nID: ${i}\nNAME: ${c.name}\nTITLE: ${c.title}\nLOCATION: ${c.location}\nSUMMARY: ${c.summary}`)
    .join('\n');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    primary_goal: persona.goals.primary,
    secondary_goals: persona.goals.secondary,
    buyers: persona.audience.buyers,
    candidates: candidatesBlock,
  });

  const response = await ask({
    system: 'You score B2B prospects for fit and suggest approach. Return strict JSON.',
    user,
    maxTokens: 4000,
  });

  const scores = extractJSON(response);

  return candidates
    .map((c, i) => ({ ...c, ...(scores.find(s => s.id === i) || { fit_score: 0 }) }))
    .filter(c => c.fit_score >= 0.5)
    .sort((a, b) => b.fit_score - a.fit_score);
}
