import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { filterSources, gateChecklist, validateCatalog } from '../lib/catalog.mjs';

const catalog = JSON.parse(await readFile(new URL('../catalog/curated-sources.json', import.meta.url), 'utf8'));

test('curated catalog is valid and intentionally small', () => {
  assert.deepEqual(validateCatalog(catalog), []);
  assert.equal(catalog.sources.length, 10);
  assert.equal(catalog.presets.length, 5);
});

test('domain is separate from source and statuses are gated', () => {
  assert.ok(catalog.sources.every((s) => s.domain && s.owner && s.repo));
  assert.equal(catalog.sources.filter((s) => s.status === 'approved').length, 0);
  assert.equal(catalog.sources.find((s) => s.id === 'uv').status, 'reference');
});

test('only one of Taste or Hallmark is selected', () => {
  assert.ok(catalog.sources.some((s) => s.id === 'hallmark'));
  assert.ok(!catalog.sources.some((s) => s.id === 'taste-skill'));
});

test('filters search domain status and kind', () => {
  assert.deepEqual(filterSources(catalog.sources, { domain: 'seo' }).map((s) => s.id), ['claude-seo']);
  assert.deepEqual(filterSources(catalog.sources, { query: 'motion' }).map((s) => s.id), ['emil-motion']);
  assert.equal(filterSources(catalog.sources, { status: 'reference' }).length, 1);
  assert.equal(filterSources(catalog.sources, { kind: 'gate-tool' })[0].id, 'skillspector');
});

test('approval requires pinned commit', () => {
  const broken = structuredClone(catalog);
  broken.sources[0].status = 'approved';
  assert.match(validateCatalog(broken).join('\n'), /pinned 40-char commit/);
  assert.equal(gateChecklist(catalog.sources[0]).length, 6);
});
