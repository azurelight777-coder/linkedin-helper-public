import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function generatePosts(persona, { count = 2 } = {}) {
  const template = await loadPrompt('post-draft');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    bio: persona.persona.bio_short,
    role: persona.persona.role,
    voice_examples: persona.voice.examples,
    voice_avoid: persona.voice.avoid,
    tone: persona.voice.tone,
    primary_goal: persona.goals.primary,
    secondary_goals: persona.goals.secondary,
    audience: persona.audience.ideal_followers,
    topics: persona.content_interests.engage_with,
    count,
  });

  const response = await ask({
    system: `You write LinkedIn posts in ${persona.persona.name}'s exact voice. Return strict JSON.`,
    user,
    maxTokens: 3000,
  });

  const { posts } = extractJSON(response);

  return posts.map(p => ({
    type: 'post_draft',
    format: p.format,
    text: p.text,
    notes: p.notes || '',
  }));
}
