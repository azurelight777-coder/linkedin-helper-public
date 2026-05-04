// Runs the full daily ritual: warmup, connect, posts. Skip leads (weekly).
import 'dotenv/config';
import { runWarmup } from '../src/warmup/run.js';
import { runConnect } from '../src/connect/run.js';
import { runPosts } from '../src/posts/run.js';
import { loadPersona } from '../src/lib/persona.js';

const persona = process.argv[2] || process.env.LINKEDIN_PERSONA;
if (!persona) {
  console.error('Usage: npm run daily -- <persona>');
  process.exit(1);
}
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ANTHROPIC_API_KEY not set in .env');
  process.exit(1);
}

const cfg = await loadPersona(persona);
const enabled = cfg.modules || {};

if (enabled.warmup) {
  try { await runWarmup(persona); } catch (e) { console.error('Warmup failed:', e.message); }
}
if (enabled.connections) {
  try { await runConnect(persona); } catch (e) { console.error('Connect failed:', e.message); }
}
if (enabled.posts) {
  try { await runPosts(persona); } catch (e) { console.error('Posts failed:', e.message); }
}
