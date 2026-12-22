import test from 'node:test';
import assert from 'node:assert/strict';
import { samples, extract } from './evidence.mjs';

const clean = samples['Clean order'];
test('read a complete order', () => assert.deepEqual(extract(clean).record,
  {Order:'O-1001', Plant:'A', Quantity:'100 units', 'Dispatch by':'16:00'}));
test('keep original locations', () => assert.equal(extract('\r\n' + clean).fields[3].hits[0].line, 6));
test('retain both conflicting sources', () => {
  const {record, fields} = extract(samples['Conflicting quantities']);
  assert.equal(record, null);
  assert.deepEqual(fields[2].hits.map(x => x.line), [4, 6]);
  assert.equal(fields[2].state, 'Conflict');
});
test('hold repeated values', () => assert.equal(extract(clean + '\nPlant: A').fields[1].state, 'Duplicate'));
test('hold missing fields', () => assert.equal(extract(samples['Missing cutoff']).record, null));
test('hold impossible times', () => assert.equal(extract(samples['Invalid time']).record, null));
test('reject zero quantity', () => assert.equal(extract(clean.replace('100 units','0 units')).record, null));
test('bound the input', () => assert.throws(() => extract('a'.repeat(4001)), RangeError));
