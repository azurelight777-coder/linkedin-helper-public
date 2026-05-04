import { loadPersona } from '../lib/persona.js';
import { restoreSession } from '../session/restore.js';
import { scrapeFeed } from './scrape.js';
import { scorePosts } from './score.js';
import { draftComments } from './draft.js';
import * as markdown from '../output/markdown.js';
import * as notion from '../output/notion.js';

const surfaces = { markdown, notion };

export async function runWarmup(personaName) {
  const persona = await loadPersona(personaName);
  console.log(`\nWarmup running for ${persona.persona.name}.`);

  const { browser, context } = await restoreSession(personaName);

  try {
    console.log('  Scraping feed...');
    const posts = await scrapeFeed(context);
    console.log(`  Got ${posts.length} posts.`);

    if (!posts.length) {
      console.log('  No posts scraped. Session may need refresh: npm run session:login -- ' + personaName);
      return;
    }

    console.log('  Scoring relevance...');
    const scored = await scorePosts(posts, persona);
    const top = scored.filter(p => p.relevance_score >= 0.5).slice(0, 5);
    console.log(`  ${top.length} posts cleared the relevance bar.`);

    if (!top.length) {
      console.log('  Nothing relevant in today\'s feed. Try again tomorrow.');
      return;
    }

    console.log('  Drafting comments...');
    const items = [];
    for (const post of top) {
      const drafted = await draftComments(post, persona);
      items.push(drafted);
    }

    const payload = {
      module: 'warmup',
      persona: persona.persona.name,
      run_at: new Date().toISOString(),
      items,
    };

    const surface = surfaces[persona.output.surface];
    if (!surface) {
      throw new Error(`Unknown output surface: ${persona.output.surface}`);
    }

    const result = await surface.write(payload, persona);
    console.log(`\nDone. Output: ${result}\n`);
  } finally {
    await browser.close();
  }
}
