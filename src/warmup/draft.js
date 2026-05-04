import { ask, loadPrompt, fillTemplate, extractJSON } from '../lib/claude.js';

export async function draftComments(post, persona) {
  const template = await loadPrompt('comment-draft');

  const user = fillTemplate(template, {
    persona_name: persona.persona.name,
    tone: persona.voice.tone,
    voice_examples: persona.voice.examples,
    voice_avoid: persona.voice.avoid,
    author: post.author,
    snippet: post.snippet,
    angle: post.engagement_angle || 'thoughtful',
  });

  const response = await ask({
    system: `You draft LinkedIn comments in ${persona.persona.name}'s exact voice. Return strict JSON.`,
    user,
    maxTokens: 1500,
  });

  const { drafts } = extractJSON(response);

  return {
    type: 'comment_target',
    post_id: post.post_id,
    post_url: post.post_url,
    author: post.author,
    snippet: post.snippet,
    relevance_score: post.relevance_score,
    drafts,
  };
}
