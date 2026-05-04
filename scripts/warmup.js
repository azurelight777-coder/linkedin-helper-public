import 'dotenv/config';
import { runWarmup } from '../src/warmup/run.js';

const persona = process.argv[2] || process.env.LINKEDIN_PERSONA;
if (!persona) {
  console.error('Usage: npm run warmup -- <persona>');
  console.error('Or set LINKEDIN_PERSONA in .env');
  process.exit(1);
}

if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ANTHROPIC_API_KEY not set in .env');
  process.exit(1);
}

await runWarmup(persona);
