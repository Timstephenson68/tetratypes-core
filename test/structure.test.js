// Checks every file against Model A's own rules. Run: node test/structure.test.js
const assert = require('assert');
const types = require('../data/types.json');
const els = require('../data/elements.json');
const { matrix } = require('../data/relations.json');
let checks = 0;
const ok = (c, m) => { assert(c, m); checks++; };
const flip = e => e[0] + (e[1] === 'e' ? 'i' : 'e');
const partner = e => ({ N: 'S', S: 'N', T: 'F', F: 'T' })[e[0]] + e[1];

// 1. Stacks follow from the leading and creative elements.
for (const t of Object.values(types)) {
  const s = t.modelA.map(p => p.element);
  ok(new Set(s).size === 8, `${t.code}: eight distinct elements`);
  ok(els[s[0]].rationality !== els[s[1]].rationality && els[s[0]].attitude !== els[s[1]].attitude, `${t.code}: creative opposite to leading in rationality and attitude`);
  ok(s[2] === partner(s[0]), `${t.code}: role has the leading's attitude, other element of its class`);
  ok(s[3] === partner(s[1]), `${t.code}: vulnerable has the creative's attitude, other element of its class`);
  [[4, 2], [5, 3], [6, 0], [7, 1]].forEach(([i, j]) => ok(s[i] === flip(s[j]), `${t.code}: position ${i + 1} mirrors position ${j + 1}`));
  ok(t.modelA.map(p => p.dimensionality).join() === '4,3,2,1,1,2,3,4', `${t.code}: dimensionality`);
  const d = t.dichotomies;
  ok(els[s[0]].attitude.startsWith(d['extravert-introvert'].slice(0, 5)), `${t.code}: leading attitude matches`);
}

// 2. Every relation follows from where B's ego elements sit in A's model.
const byPos = {
  '1,2': ['Identity'], '5,6': ['Duality'], '6,5': ['Activation'], '2,1': ['Mirror'], '1,4': ['Kindred'],
  '5,8': ['Semi-duality'], '3,2': ['Business'], '7,6': ['Illusionary'], '3,4': ['Super-ego'],
  '7,8': ['Extinguishment'], '8,7': ['Quasi-identity'], '4,3': ['Conflict'],
  '6,7': ['Benefit', 'benefactor'], '8,5': ['Benefit', 'beneficiary'],
  '2,3': ['Supervision', 'supervisor'], '4,1': ['Supervision', 'supervisee'],
};
for (const a of Object.values(types)) for (const b of Object.values(types)) {
  const sa = a.modelA.map(p => p.element);
  const key = [sa.indexOf(b.modelA[0].element) + 1, sa.indexOf(b.modelA[1].element) + 1].join();
  const [rel, role] = byPos[key];
  const got = matrix[a.code][b.code];
  ok(got.relation === rel && got.role === role, `${a.code}->${b.code}: expected ${rel} ${role || ''}, file has ${got.relation} ${got.role || ''}`);
  const back = matrix[b.code][a.code];
  ok(back.relation === got.relation, `${a.code}<->${b.code}: same relation both ways`);
}
console.log(`All ${checks} checks passed.`);
