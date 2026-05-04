import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function scorePosts(posts, persona) {
  if (!posts.length) return [];

  const template = await loadPrompt('score-relevance');

  const postsBlock = posts
    .map(p => `---\nPOST_ID: ${p.post_id}\nAUTHOR: ${p.author}\nCONTENT: ${p.snippet}`)
    .join('\n');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    bio: persona.persona.bio_short,
    engage_with: persona.content_interests.engage_with,
    skip: persona.content_interests.skip,
    posts: postsBlock,
  });

  const response = await ask({
    system: 'You score LinkedIn posts for relevance. Return strict JSON.',
    user,
    maxTokens: 4000,
  });

  const scores = extractJSON(response);
  const byId = new Map(scores.map(s => [s.post_id, s]));

  return posts
    .map(p => ({ ...p, ...(byId.get(p.post_id) || { relevance_score: 0, engagement_angle: 'skip' }) }))
    .filter(p => !p.skip_reason)
    .sort((a, b) => b.relevance_score - a.relevance_score);
}
