import { loadPersona } from '../lib/persona.js';
import { restoreSession } from '../session/restore.js';
import { searchTargets } from './search.js';
import { scoreCandidates } from './score.js';
import { draftNote } from './draft.js';
import * as markdown from '../output/markdown.js';
import * as notion from '../output/notion.js';

const surfaces = { markdown, notion };

export async function runConnect(personaName, { maxToOutput = 3 } = {}) {
  const persona = await loadPersona(personaName);
  console.log(`\nConnect running for ${persona.persona.name}.`);

  const { browser, context } = await restoreSession(personaName);

  try {
    console.log('  Searching for candidates...');
    const candidates = await searchTargets(context, persona, { maxResults: 10 });
    console.log(`  Got ${candidates.length} candidates.`);

    if (!candidates.length) {
      console.log('  No candidates found. Check connection_targets in persona file.');
      return;
    }

    console.log('  Scoring fit...');
    const scored = await scoreCandidates(candidates, persona);
    const top = scored.slice(0, maxToOutput);
    console.log(`  ${top.length} candidates cleared the fit bar.`);

    if (!top.length) {
      console.log('  No strong matches today. Try widening connection_targets.');
      return;
    }

    console.log('  Drafting notes...');
    const items = [];
    for (const candidate of top) {
      const drafted = await draftNote(candidate, persona);
      items.push(drafted);
    }

    const payload = {
      module: 'connect',
      persona: persona.persona.name,
      run_at: new Date().toISOString(),
      items,
    };

    const surface = surfaces[persona.output.surface];
    if (!surface) throw new Error(`Unknown output surface: ${persona.output.surface}`);

    const result = await surface.write(payload, persona);
    console.log(`\nDone. Output: ${result}\n`);
  } finally {
    await browser.close();
  }
}
