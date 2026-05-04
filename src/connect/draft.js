import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function draftNote(candidate, persona) {
  const template = await loadPrompt('connection-note');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    persona_role: persona.persona.role,
    voice_examples: persona.voice.examples,
    voice_avoid: persona.voice.avoid,
    target_name: candidate.name,
    target_title: candidate.title,
    target_summary: candidate.summary,
    fit_reason: candidate.fit_reason || '',
  });

  const response = await ask({
    system: `You draft LinkedIn connection request notes in ${persona.persona.name}'s voice. Notes must be under 200 characters.`,
    user,
    maxTokens: 1000,
  });

  const { drafts } = extractJSON(response);

  return {
    type: 'connection_target',
    name: candidate.name,
    title: candidate.title,
    location: candidate.location,
    profile_url: candidate.profile_url,
    fit_score: candidate.fit_score,
    fit_reason: candidate.fit_reason,
    drafts,
  };
}
