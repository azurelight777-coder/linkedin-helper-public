// B2B lead mining. Reads public LinkedIn search results only. Conservative volume.

export async function mineLeads(context, persona, { maxResults = 25 } = {}) {
  const queries = buildBuyerQueries(persona);
  const seen = new Map();
  const page = await context.newPage();

  try {
    for (const query of queries.slice(0, 4)) {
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
        if (!seen.has(r.profile_url)) {
          seen.set(r.profile_url, { ...r, search_query: query });
        }
      }

      if (seen.size >= maxResults) break;
      await page.waitForTimeout(4000 + Math.random() * 3000);
    }
  } finally {
    await page.close();
  }

  return Array.from(seen.values()).slice(0, maxResults);
}

function buildBuyerQueries(persona) {
  const queries = [];
  for (const buyer of persona.audience.buyers || []) {
    queries.push(buyer);
    for (const geo of (persona.connection_targets.geo || []).slice(0, 1)) {
      queries.push(`${buyer} ${geo}`);
    }
  }
  return queries;
}
