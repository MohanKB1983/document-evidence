// A small, explicit grammar. The original line numbers survive blank lines.
export const samples = {
  'Clean order': 'NORTHSTAR / ORDER NOTE\nOrder: O-1001\nPlant: A\nQuantity: 100 units\nDispatch by: 16:00',
  'Conflicting quantities': 'NORTHSTAR / CORRECTION\nOrder: O-1001\nPlant: A\nQuantity: 100 units\nDispatch by: 16:00\nQuantity: 140 units',
  'Missing cutoff': 'NORTHSTAR / DRAFT\nOrder: O-1001\nPlant: B\nQuantity: 40 units',
  'Invalid time': 'NORTHSTAR / ORDER NOTE\nOrder: O-1001\nPlant: A\nQuantity: 100 units\nDispatch by: 25:30'
};

const rules = [
  ['Order', /^O-\d{4}$/],
  ['Plant', /^[AB]$/],
  ['Quantity', /^[1-9]\d{0,5} units$/],
  ['Dispatch by', /^(?:[01]\d|2[0-3]):[0-5]\d$/]
];

export function extract(text) {
  if (typeof text !== 'string' || text.length > 4000) throw new RangeError('Use up to 4,000 characters.');
  const lines = text.split(/\r\n?|\n/);
  const fields = rules.map(([name, pattern]) => {
    const hits = [];
    lines.forEach((raw, i) => {
      const k = raw.indexOf(':');
      if (k < 0 || raw.slice(0, k).trim().toLowerCase() !== name.toLowerCase()) return;
      hits.push({ line: i + 1, value: raw.slice(k + 1).trim() });
    });
    let state = 'Matched';
    if (!hits.length) state = 'Missing';
    else if (hits.length > 1) state = new Set(hits.map(h => h.value)).size > 1 ? 'Conflict' : 'Duplicate';
    else if (!pattern.test(hits[0].value)) state = 'Invalid';
    return { name, hits, state };
  });
  const ready = fields.every(f => f.state === 'Matched');
  return { fields, record: ready ? Object.fromEntries(fields.map(f => [f.name, f.hits[0].value])) : null };
}
