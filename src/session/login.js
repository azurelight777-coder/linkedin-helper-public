import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import readline from 'node:readline/promises';

export async function loginFlow(personaName) {
  const sessionDir = resolve('.sessions');
  await mkdir(sessionDir, { recursive: true });
  const sessionPath = `${sessionDir}/${personaName}.json`;

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.linkedin.com/login');

  console.log(`\nA browser window has opened.`);
  console.log(`Log in to LinkedIn as ${personaName}. Handle 2FA if prompted.`);
  console.log(`Once you see the home feed, return here and press Enter.\n`);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await rl.question('Press Enter when logged in... ');
  rl.close();

  await context.storageState({ path: sessionPath });
  console.log(`\nSession saved to ${sessionPath}`);

  await browser.close();
}
