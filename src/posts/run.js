import { loadPersona } from '../lib/persona.js';
import { generatePosts } from './generate.js';
import * as markdown from '../output/markdown.js';
import * as notion from '../output/notion.js';

const surfaces = { markdown, notion };

export async function runPosts(personaName) {
  const persona = await loadPersona(personaName);
  console.log(`\nPost drafting for ${persona.persona.name}.`);

  const count = parseCadence(persona.posting?.cadence);
  console.log(`  Cadence: ${persona.posting?.cadence || 'default'} -> ${count} draft(s).`);

  const items = await generatePosts(persona, { count });
  console.log(`  Drafted ${items.length} post(s).`);

  const payload = {
    module: 'posts',
    persona: persona.persona.name,
    run_at: new Date().toISOString(),
    items,
  };

  const surface = surfaces[persona.output.surface];
  if (!surface) throw new Error(`Unknown output surface: ${persona.output.surface}`);

  const result = await surface.write(payload, persona);
  console.log(`\nDone. Output: ${result}\n`);
}

function parseCadence(cadence) {
  if (!cadence) return 2;
  const match = cadence.match(/^(\d+)\s*\/\s*day/i);
  if (match) return parseInt(match[1], 10);
  return 2;
}
