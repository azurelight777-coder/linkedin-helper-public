import { loadPersona } from '../lib/persona.js';
import { restoreSession } from '../session/restore.js';
import { mineLeads } from './mine.js';
import { scoreLeads } from './score.js';
import * as markdown from '../output/markdown.js';
import * as notion from '../output/notion.js';

const surfaces = { markdown, notion };

export async function runLeads(personaName, { maxToOutput = 8 } = {}) {
  const persona = await loadPersona(personaName);
  console.log(`\nLead mining for ${persona.persona.name}.`);

  const { browser, context } = await restoreSession(personaName);

  try {
    console.log('  Mining candidates...');
    const candidates = await mineLeads(context, persona, { maxResults: 25 });
    console.log(`  Got ${candidates.length} candidates.`);

    if (!candidates.length) {
      console.log('  No candidates. Check audience.buyers in persona file.');
      return;
    }

    console.log('  Scoring fit and drafting approach...');
    const scored = await scoreLeads(candidates, persona);
    const top = scored.slice(0, maxToOutput);
    console.log(`  ${top.length} leads cleared the fit bar.`);

    if (!top.length) {
      console.log('  No strong leads this run. Try widening audience.buyers.');
      return;
    }

    const items = top.map(c => ({
      type: 'lead',
      name: c.name,
      title: c.title,
      location: c.location,
      profile_url: c.profile_url,
      fit_score: c.fit_score,
      fit_reason: c.fit_reason,
      talking_points: c.talking_points || [],
      suggested_approach: c.suggested_approach || '',
    }));

    const payload = {
      module: 'leads',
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
