import 'dotenv/config';
import { validateSession } from '../src/session/validate.js';

const persona = process.argv[2] || process.env.LINKEDIN_PERSONA;
if (!persona) {
  console.error('Usage: npm run session:check -- <persona>');
  process.exit(1);
}

const ok = await validateSession(persona);
if (ok) {
  console.log(`Session for "${persona}" is alive.`);
  process.exit(0);
} else {
  console.log(`Session for "${persona}" is expired or invalid.`);
  console.log(`Re-login: npm run session:login -- ${persona}`);
  process.exit(1);
}
