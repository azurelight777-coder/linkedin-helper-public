// LinkedIn people search scraping. Public results only, no auth-walled data.

export async function searchTargets(context, persona, { maxResults = 10 } = {}) {
  const queries = buildQueries(persona.connection_targets);
  const allResults = [];
  const page = await context.newPage();

  try {
    for (const query of queries.slice(0, 3)) {
      const url = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(query)}&origin=GLOBAL_SEARCH_HEADER`;
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(3000 + Math.random() * 2000);

      const results = await page.evaluate(() => {
        const cards = document.querySelectorAll('.reusable-search__result-container, [data-chameleon-result-urn]');
        const out = [];

        for (const card of cards) {
          const linkEl = card.querySelector('.entity-result__title-text a, a.app-aware-link[href*="/in/"]');
          if (!linkEl) continue;

          const profile_url = linkEl.href.split('?')[0];
          const name = linkEl.textContent?.trim().split('\n')[0]?.trim() || '';
          if (!name || name === 'LinkedIn Member') continue;

          const title = card.querySelector('.entity-result__primary-subtitle')?.textContent?.trim() || '';
          const location = card.querySelector('.entity-result__secondary-subtitle')?.textContent?.trim() || '';
          const summary = card.querySelector('.entity-result__summary')?.textContent?.trim() || '';

          out.push({ name, profile_url, title, location, summary });
        }

        return out;
      });

      for (const r of results) {
        if (!allResults.find(x => x.profile_url === r.profile_url)) {
          allResults.push({ ...r, search_query: query });
        }
      }

      if (allResults.length >= maxResults) break;
      await page.waitForTimeout(4000 + Math.random() * 3000);
    }
  } finally {
    await page.close();
  }

  return allResults.slice(0, maxResults);
}

function buildQueries(targets) {
  const queries = [];
  for (const title of targets.titles || []) {
    for (const industry of (targets.industries || []).slice(0, 2)) {
      queries.push(`${title} ${industry}`);
    }
    if (!targets.industries?.length) queries.push(title);
  }
  return queries;
}
