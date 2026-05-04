// LinkedIn DOM changes regularly. Selectors here use multiple fallbacks
// and prefer data-urn (stable activity ID) over class names.

const FEED_URL = 'https://www.linkedin.com/feed/';

export async function scrapeFeed(context, { targetCount = 25 } = {}) {
  const page = await context.newPage();
  await page.goto(FEED_URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000 + Math.random() * 2000);

  await scrollToLoad(page, targetCount);

  const posts = await page.evaluate((count) => {
    const cards = document.querySelectorAll('[data-urn^="urn:li:activity:"], .feed-shared-update-v2');
    const results = [];

    for (const card of cards) {
      if (results.length >= count) break;

      const urn = card.getAttribute('data-urn') || card.querySelector('[data-urn^="urn:li:activity:"]')?.getAttribute('data-urn');
      if (!urn) continue;

      const activityId = urn.split(':').pop();
      const post_url = `https://www.linkedin.com/feed/update/${urn}/`;

      const isPromoted = card.textContent?.includes('Promoted') || card.querySelector('[aria-label*="romoted"]');
      if (isPromoted) continue;

      const author = card.querySelector('.update-components-actor__name, .feed-shared-actor__name, [data-test-id="actor-name"]')?.textContent?.trim()
        || card.querySelector('.update-components-actor__title span[aria-hidden="true"]')?.textContent?.trim()
        || 'Unknown';

      const headline = card.querySelector('.update-components-actor__description, .feed-shared-actor__description')?.textContent?.trim() || '';

      const body = card.querySelector('.update-components-text, .feed-shared-update-v2__description, .feed-shared-text')?.textContent?.trim() || '';

      const reactions = card.querySelector('.social-details-social-counts__reactions-count, [data-test-id="social-actions__reactions-count"]')?.textContent?.trim() || '0';
      const comments = card.querySelector('.social-details-social-counts__comments, [data-test-id="social-actions__comments-count"]')?.textContent?.trim() || '0';

      if (!body || body.length < 30) continue;

      results.push({
        post_id: activityId,
        post_url,
        author,
        headline,
        snippet: body.slice(0, 800),
        engagement: { reactions, comments },
      });
    }

    return results;
  }, targetCount);

  await page.close();
  return posts;
}

async function scrollToLoad(page, targetCount) {
  let lastHeight = 0;
  for (let i = 0; i < 8; i++) {
    const cards = await page.locator('[data-urn^="urn:li:activity:"]').count();
    if (cards >= targetCount) break;

    await page.evaluate(() => window.scrollBy(0, 1500));
    await page.waitForTimeout(2000 + Math.random() * 2000);

    const newHeight = await page.evaluate(() => document.body.scrollHeight);
    if (newHeight === lastHeight) break;
    lastHeight = newHeight;
  }
}
