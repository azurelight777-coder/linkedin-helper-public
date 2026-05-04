import { Client } from '@notionhq/client';

let client = null;
function getClient() {
  if (!client) {
    if (!process.env.NOTION_API_KEY) throw new Error('NOTION_API_KEY not set in .env');
    client = new Client({ auth: process.env.NOTION_API_KEY });
  }
  return client;
}

export async function write(payload, persona) {
  const databaseId = persona.output.notion_database_id;
  if (!databaseId) throw new Error('persona.output.notion_database_id is required for notion surface');

  const date = payload.run_at.slice(0, 10);
  const title = `${persona.persona.name} - ${cap(payload.module)} - ${date}`;
  const blocks = buildBlocks(payload);

  const response = await getClient().pages.create({
    parent: { database_id: databaseId },
    properties: {
      Name: { title: [{ text: { content: title } }] },
      Date: { date: { start: date } },
      Module: { select: { name: payload.module } },
      Persona: { rich_text: [{ text: { content: persona.persona.name } }] },
    },
    children: blocks,
  });

  return response.url;
}

function buildBlocks(payload) {
  const renderer = renderers[payload.module] || renderers.default;
  return renderer(payload);
}

const renderers = {
  warmup(payload) {
    const blocks = [
      h2('Comment Targets'),
      p('Pick one per post, paste on LinkedIn manually. Aim for 3 of 5.'),
      divider(),
    ];
    payload.items.forEach((item, i) => {
      blocks.push(h3(`${i + 1}. ${item.author}`));
      blocks.push(p(`Relevance: ${pct(item.relevance_score)}`, [link('  Open post', item.post_url)]));
      blocks.push(quote(snippet(item.snippet, 400)));
      blocks.push(p('Pick one:', [], { bold: true }));
      item.drafts.forEach(d => blocks.push(numbered(`(${d.tone}) ${d.text}`)));
      blocks.push(divider());
    });
    return blocks;
  },

  connect(payload) {
    const blocks = [h2('Connection Targets'), p('Click profile, click Connect, paste note, send. Aim for 2 to 3.'), divider()];
    payload.items.forEach((item, i) => {
      blocks.push(h3(`${i + 1}. ${item.name}`));
      blocks.push(p(`${item.title}  ·  ${item.location || ''}`));
      blocks.push(p(`Fit: ${pct(item.fit_score)}`, [link('  Profile', item.profile_url)]));
      if (item.fit_reason) blocks.push(callout(item.fit_reason));
      blocks.push(p('Pick a note:', [], { bold: true }));
      item.drafts.forEach(d => blocks.push(numbered(`(${d.tone}, ${d.char_count || d.text.length} chars) ${d.text}`)));
      blocks.push(divider());
    });
    return blocks;
  },

  posts(payload) {
    const blocks = [h2('Post Drafts'), p('Review, edit, post manually.'), divider()];
    payload.items.forEach((item, i) => {
      blocks.push(h3(`Draft ${i + 1} (${item.format})`));
      blocks.push(code(item.text));
      if (item.notes) blocks.push(callout(item.notes));
      blocks.push(p(`Character count: ${item.text.length}`));
      blocks.push(divider());
    });
    return blocks;
  },

  leads(payload) {
    const blocks = [h2('B2B Leads This Week'), p(`${payload.items.length} prospects.`), divider()];
    payload.items.forEach((item, i) => {
      blocks.push(h3(`${i + 1}. ${item.name}`));
      blocks.push(p(`${item.title}  ·  ${item.location || ''}`));
      blocks.push(p(`Fit: ${pct(item.fit_score)}`, [link('  Profile', item.profile_url)]));
      if (item.fit_reason) blocks.push(callout(item.fit_reason));
      if (item.talking_points?.length) {
        blocks.push(p('Talking points:', [], { bold: true }));
        item.talking_points.forEach(t => blocks.push(bullet(t)));
      }
      if (item.suggested_approach) {
        blocks.push(p('Suggested approach:', [], { bold: true }));
        blocks.push(p(item.suggested_approach));
      }
      blocks.push(divider());
    });
    return blocks;
  },

  default(payload) {
    return [code(JSON.stringify(payload.items, null, 2))];
  },
};

const h2 = text => ({ object: 'block', type: 'heading_2', heading_2: { rich_text: [{ text: { content: text } }] } });
const h3 = text => ({ object: 'block', type: 'heading_3', heading_3: { rich_text: [{ text: { content: text } }] } });
const p = (text, extra = [], annotations = {}) => ({
  object: 'block',
  type: 'paragraph',
  paragraph: { rich_text: [{ text: { content: text }, annotations }, ...extra] },
});
const link = (text, url) => ({ text: { content: text, link: { url } }, annotations: { underline: true } });
const quote = text => ({ object: 'block', type: 'quote', quote: { rich_text: [{ text: { content: text } }] } });
const numbered = text => ({ object: 'block', type: 'numbered_list_item', numbered_list_item: { rich_text: [{ text: { content: text } }] } });
const bullet = text => ({ object: 'block', type: 'bulleted_list_item', bulleted_list_item: { rich_text: [{ text: { content: text } }] } });
const callout = text => ({ object: 'block', type: 'callout', callout: { rich_text: [{ text: { content: text } }] }, icon: { emoji: '💡' } });
const code = text => ({ object: 'block', type: 'code', code: { rich_text: [{ text: { content: text.slice(0, 1900) } }], language: 'plain text' } });
const divider = () => ({ object: 'block', type: 'divider', divider: {} });

function pct(n) { return `${((n || 0) * 100).toFixed(0)}%`; }
function snippet(s, max) { const c = (s || '').replace(/\n+/g, ' '); return c.length > max ? c.slice(0, max) + '...' : c; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
