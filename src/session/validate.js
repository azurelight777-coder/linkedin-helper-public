import { restoreSession } from './restore.js';

export async function validateSession(personaName) {
  const { browser, context } = await restoreSession(personaName);
  try {
    const page = await context.newPage();
    await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'domcontentloaded' });
    const url = page.url();
    const isLoggedIn = url.includes('/feed') && !url.includes('/login') && !url.includes('/checkpoint');
    return isLoggedIn;
  } finally {
    await browser.close();
  }
}
