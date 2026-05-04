import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function write(payload, persona) {
  const date = new Date().toISOString().slice(0, 10);
  const slug = persona.persona.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const dir = resolve('output', slug);
  await mkdir(dir, { recursive: true });

  const path = `${dir}/${payload.module}-${date}.md`;
  const md = renderMarkdown(payload, persona);
  await writeFile(path, md, 'utf-8');
  return path;
}

function renderMarkdown(payload, persona) {
  const date = payload.run_at.slice(0, 10);
  const lines = [];
  lines.push(`# ${persona.persona.name} - Daily ${cap(payload.module)}`);
  lines.push(`*${date}*`);
  lines.push('');
  lines.push(`Generated at ${payload.run_at}.`);
  lines.push('');
  lines.push('---');
  lines.push('');

  const renderer = renderers[payload.module] || renderers.default;
  lines.push(...renderer(payload));

  return lines.join('\n');
}

const renderers = {
  warmup(payload) {
    const lines = ['## Comment Targets', '', 'Pick one per post, paste on LinkedIn manually. Aim for 3 of 5.', ''];
    payload.items.forEach((item, i) => {
      lines.push(`### ${i + 1}. ${item.author}`);
      lines.push(`Relevance: ${pct(item.relevance_score)}  ·  [Open post](${item.post_url})`);
      lines.push('');
      lines.push(`> ${snippet(item.snippet, 400)}`);
      lines.push('');
      lines.push('**Pick one:**');
      lines.push('');
      item.drafts.forEach((d, j) => {
        lines.push(`${j + 1}. *(${d.tone})* ${d.text}`);
        lines.push('');
      });
      lines.push('---');
      lines.push('');
    });
    return lines;
  },

  connect(payload) {
    const lines = ['## Connection Targets', '', 'Click each profile, click Connect, paste a note, send. Aim for 2 to 3 today.', ''];
    payload.items.forEach((item, i) => {
      lines.push(`### ${i + 1}. ${item.name}`);
      lines.push(`${item.title}  ·  ${item.location || ''}`);
      lines.push(`Fit: ${pct(item.fit_score)}  ·  [Profile](${item.profile_url})`);
      lines.push('');
      if (item.fit_reason) {
        lines.push(`*Why:* ${item.fit_reason}`);
        lines.push('');
      }
      lines.push('**Pick a note (under 200 chars):**');
      lines.push('');
      item.drafts.forEach((d, j) => {
        lines.push(`${j + 1}. *(${d.tone}, ${d.char_count || d.text.length} chars)* ${d.text}`);
        lines.push('');
      });
      lines.push('---');
      lines.push('');
    });
    return lines;
  },

  posts(payload) {
    const lines = ['## Post Drafts', '', 'Review, edit, post manually at your usual times.', ''];
    payload.items.forEach((item, i) => {
      lines.push(`### Draft ${i + 1} (${item.format})`);
      lines.push('');
      lines.push('```');
      lines.push(item.text);
      lines.push('```');
      lines.push('');
      if (item.notes) lines.push(`*Notes:* ${item.notes}`);
      lines.push('');
      lines.push(`Character count: ${item.text.length}`);
      lines.push('');
      lines.push('---');
      lines.push('');
    });
    return lines;
  },

  leads(payload) {
    const lines = ['## B2B Leads This Week', '', `${payload.items.length} prospects. Reach out at your own cadence.`, ''];
    payload.items.forEach((item, i) => {
      lines.push(`### ${i + 1}. ${item.name}`);
      lines.push(`${item.title}  ·  ${item.location || ''}`);
      lines.push(`Fit: ${pct(item.fit_score)}  ·  [Profile](${item.profile_url})`);
      lines.push('');
      if (item.fit_reason) {
        lines.push(`*Why:* ${item.fit_reason}`);
        lines.push('');
      }
      if (item.talking_points?.length) {
        lines.push('**Talking points:**');
        item.talking_points.forEach(p => lines.push(`- ${p}`));
        lines.push('');
      }
      if (item.suggested_approach) {
        lines.push(`**Suggested approach:** ${item.suggested_approach}`);
        lines.push('');
      }
      lines.push('---');
      lines.push('');
    });
    return lines;
  },

  default(payload) {
    return ['```json', JSON.stringify(payload.items, null, 2), '```'];
  },
};

function pct(n) {
  return `${((n || 0) * 100).toFixed(0)}%`;
}

function snippet(s, max) {
  const clean = (s || '').replace(/\n+/g, ' ');
  return clean.length > max ? clean.slice(0, max) + '...' : clean;
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
