import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {readProfile} from '../src/lib/profile.mjs';
import {readRegister} from '../src/lib/register.mjs';

const read = name => readFileSync(new URL('../docs/case-study/'+name+'.md', import.meta.url),'utf8');
const profile = read('Unternehmensprofil-v0.2');
const base = readRegister(read('Unternehmensregister'));
test('approved profile matches the register and preserves historical headcount',()=>{
  const previous = readRegister(read('Unternehmensregister').replace('Aktueller Stand v0.2','Aktueller Stand v0.1'));
  const s = readProfile(profile,base);
  assert.equal(s.version,base.version);
  assert.equal(base.version,'v0.2');
  assert.equal(previous.sites.length,4);
  assert.equal(s.locations.length,7);
  assert.equal(base.total,previous.total);
  assert.equal(s.locations.slice(3).reduce((n,site)=>n+site.size,0),previous.sites.at(-1).size);
  assert.deepEqual(base.contracts,previous.contracts);
  assert.deepEqual(base.systems,previous.systems);
});
test('rejects mismatched versions and site allocations',()=>{
  assert.throws(()=>readProfile(profile.replace('v0.2','v0.9'),base),/Profilversion/);
  assert.throws(()=>readProfile(profile.replace('Wien | 350','Wien | 340').replace('Breslau | 450','Breslau | 460'),base),/Standorte/);
});
test('profile covers the full reporting structure and commercial activities',()=>{
  const s=readProfile(profile,base);
  assert.equal(s.leaders.find(role=>role.label==='COO').areas.length,base.businesses.length);
  assert.equal(s.revision.to,s.board.from);
  assert.equal(s.divisions.length,base.businesses.length);
  assert.equal(s.teams.length,6);
  assert.equal(s.people.length,8);
  assert.equal(s.steps.length,6);
});
test('inconsistent staffing, revenue, budget and EBIT are rejected',()=>{
  for(const [before,after] of [['| Wien | 350','| Wien | 360'],['| 540 |','| 530 |'],['| 13,5 |','| 13,6 |'],['67,5 Mio. € EBIT','77,5 Mio. € EBIT']]){
    assert.throws(()=>readProfile(profile.replace(before,after),base),/Summe|Ergebnisrechnung/);
  }
});
