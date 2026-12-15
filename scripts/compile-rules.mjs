import { readFile, writeFile } from 'node:fs/promises';

const RESOURCE_TYPES = new Set([
  'main_frame', 'sub_frame', 'stylesheet', 'script', 'image', 'font', 'object',
  'xmlhttprequest', 'ping', 'csp_report', 'media', 'websocket', 'webtransport', 'other',
]);

const csv = await readFile(new URL('../data/germany.csv', import.meta.url), 'utf8');

const rules = csv.split('\n').filter(Boolean).map((line, index) => {
  const [urlFilter, flag] = line.split(',').map((part) => part?.trim());
  return {
    id: index + 1,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter,
      resourceTypes: RESOURCE_TYPES.has(flag) ? [flag] : undefined,
    },
  };
});

await writeFile(new URL('../extension/rules.json', import.meta.url), JSON.stringify(rules, null, 2));
console.log(`Compiled ${rules.length} rules`);
