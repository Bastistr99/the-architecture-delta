import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readRegister } from '../src/lib/register.mjs';

const source = readFileSync(new URL('../docs/case-study/Unternehmensregister.md', import.meta.url), 'utf8');

test('current register supplies the site and no internal change history', () => {
  const c = readRegister(source);
  assert.ok(c.sites.length && c.contracts.length && c.systems.length && c.businesses.length);
  assert.ok(!JSON.stringify(c).includes('SHA-256'));
});

test('rejects a discrepancy in headcount', () => {
  const changed = source.replace(/(\| \*\*Gesamt\*\* \| )[^|]+/g, '$1**1** ');
  assert.throws(() => readRegister(changed), /Gesamtzahl/);
});

test('new scenario replaces a subject and inherits the others', () => {
  const prev = readRegister(source);
  const next = source.replace('Aktueller Stand '+prev.version, 'Aktueller Stand v999.0') +
    '\n## v999.0 · Szenarioannahmen\n\n### Offene Festlegungen\n\nTeständerung.\n';
  const current = readRegister(next);
  assert.equal(current.openQuestions,'Teständerung.');
  assert.deepEqual(current.sites,prev.sites);
});

test('unpublished versions do not change the current page', () => {
  assert.deepEqual(readRegister(source+'\n## v999.0 · Szenarioannahmen\n\n### Prozesse\n'), readRegister(source));
});
