import 'dotenv/config';
import { runConnect } from '../src/connect/run.js';

const persona = process.argv[2] || process.env.LINKEDIN_PERSONA;
if (!persona) {
  console.error('Usage: npm run connect -- <persona>');
  process.exit(1);
}
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ANTHROPIC_API_KEY not set in .env');
  process.exit(1);
}

await runConnect(persona);
