import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import yaml from 'yaml';

export async function loadPersona(name) {
  const path = resolve(`config/persona.${name}.yaml`);
  const text = await readFile(path, 'utf-8');
  const data = yaml.parse(text);
  validate(data, name);
  return data;
}

function validate(data, name) {
  const required = ['persona', 'voice', 'goals', 'audience', 'content_interests', 'modules', 'output'];
  const missing = required.filter(k => !data[k]);
  if (missing.length) {
    throw new Error(`persona.${name}.yaml is missing required sections: ${missing.join(', ')}`);
  }
  if (!data.persona.name) throw new Error(`persona.${name}.yaml: persona.name is required`);
  if (!data.voice.examples?.length) throw new Error(`persona.${name}.yaml: at least one voice example is required`);
  if (!data.output.surface) throw new Error(`persona.${name}.yaml: output.surface is required`);
}
