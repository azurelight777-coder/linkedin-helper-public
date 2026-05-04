import Anthropic from '@anthropic-ai/sdk';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const client = new Anthropic();

const MODEL = 'claude-opus-4-7';

export async function ask({ system, user, maxTokens = 2000, model = MODEL }) {
  const response = await client.messages.create({
    model,
    max_tokens: maxTokens,
    system,
    messages: [{ role: 'user', content: user }],
  });
  return response.content[0].text;
}

export async function loadPrompt(name) {
  const path = resolve(`prompts/${name}.md`);
  return await readFile(path, 'utf-8');
}

export function fillTemplate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    if (value === undefined) return match;
    return Array.isArray(value) ? value.map(v => `- ${v}`).join('\n') : String(value);
  });
}

export function extractJSON(text) {
  const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
  if (!match) throw new Error(`No JSON found in Claude response:\n${text}`);
  return JSON.parse(match[1]);
}
