import 'dotenv/config';
import { loginFlow } from '../src/session/login.js';

const persona = process.argv[2] || process.env.LINKEDIN_PERSONA;
if (!persona) {
  console.error('Usage: npm run session:login -- <persona>');
  console.error('Or set LINKEDIN_PERSONA in .env');
  process.exit(1);
}

await loginFlow(persona);
