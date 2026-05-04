import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { access } from 'node:fs/promises';

export async function restoreSession(personaName, { headless = true } = {}) {
  const sessionPath = resolve(`.sessions/${personaName}.json`);

  try {
    await access(sessionPath);
  } catch {
    throw new Error(
      `No saved session for "${personaName}". Run: npm run session:login -- ${personaName}`
    );
  }

  const browser = await chromium.launch({ headless });
  const context = await browser.newContext({
    storageState: sessionPath,
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 900 },
  });

  return { browser, context };
}
