// Checks the Model AG-16 data against Jared Vaughan's rules, his published chart, Model A and Model L.
// Run: node test/model-ag-16.test.js
const assert = require('assert');
const A = require('../data/types.json');
const MA = require('../data/relations.json').matrix;
const subs = require('../model-l/subelements.json');
const LT = require('../model-l/types.json');
const LP = require('../model-l/positions.json');
const S = require('../model-ag-16/sets.json');
const F = require('../model-ag-16/functions.json');
const C = require('../model-ag-16/columns.json');
const N = require('../model-ag-16/scores.json');
const T = require('../model-ag-16/types.json');
let checks = 0;
const ok = (c, m) => { assert(c, m); checks++; };
const col = id => { const [t, i] = [id.slice(0, 4), +id.slice(4) - 1]; return r => N[r][t][i]; };

// The sets are fourteen halves of seven dichotomies.
for (const [a, b] of [['Accepting', 'Producing'], ['Conscious', 'Unconscious'], ['Bold', 'Cautious']])
  ok([...S[a], ...S[b]].sort().join() === '1,2,3,4,5,6,7,8', `${a} and ${b} cover the eight positions`);
ok(Object.values(S).every(s => s.length === 4 && new Set(s).size === 4), 'every set has four positions');
ok(Object.keys(F).length === 16 && C.length === 64 && new Set(C.map(c => c.id)).size === 64, 'sixteen functions, sixty-four columns');

// All 1,024 scores, worked out from the rules separately for each of the sixteen types.
for (const [t, v] of Object.entries(A)) {
  const stack = v.modelA.map(p => p.element), at = e => stack.indexOf(e) + 1;
  for (const [r, f] of Object.entries(F)) {
    const lead = stack[f.leadPosition - 1], other = lead[1] === 'e' ? 'i' : 'e', letter = stack[f.partnerPosition - 1][0];
    for (const c of C) {
      let s = 1;
      if (c.rule === 'leading-role') s += S[c.onePoint].includes(f.leadPosition) + 2 * S[c.twoPoints].includes(f.leadPosition);
      else {
        // As information the element consults the opposite attitude; as energy it acts through its own.
        const partner = at(letter + (c.mode === 'energy' ? lead[1] : other));
        s += S[c.base].includes(f.leadPosition) + S[c.set].includes(f.leadPosition) + S[c.set].includes(partner);
      }
      ok(col(c.id)(r) === s, `${t} ${r} ${c.id}: rules give ${s}, file has ${col(c.id)(r)}`);
    }
    // Each function is the pairing that leads the type it is named after.
    const code = T[t].functions[r], home = subs[code].homeType, rel = MA[t][home];
    ok(code === `${lead}(${letter}.)`, `${t} ${r}: pairing`);
    ok(rel.relation === f.relation, `${t} ${r}: ${home} is ${rel.relation}`);
    const role = { Beneficiary: 'benefactor', Benefactor: 'beneficiary', Supervisee: 'supervisor', Supervisor: 'supervisee' }[r];
    ok(rel.role === role, `${t} ${r}: direction`);
  }
  ok(new Set(Object.values(T[t].functions)).size === 16, `${t}: sixteen distinct pairings`);
}

// Four columns of Jared's demonstrative and mobilising chart for the ILE, copied from the chart itself:
// strong; inert; valued as information; valued as energy.
const chart = {
  'Identity': '4343', 'Quasi-Identical': '4323', 'Activity': '2343', 'Super-Ego': '2323',
  'Cooperation': '3232', 'Benefactor': '3232', 'Beneficiary': '3434', 'Kindred': '3434',
  'Supervisor': '2321', 'Illusionary': '2321', 'Semi-Dual': '2123', 'Supervisee': '2123',
  'Conflictor': '1212', 'Dual': '1232', 'Extinguishment': '3212', 'Mirror': '3232',
};
for (const [r, row] of Object.entries(chart))
  ok(['DM-A1', 'DM-A2', 'DM-A6', 'DM-A8'].map(id => col(id)(r)).join('') === row, `${r}: matches the chart`);

// Beside Model A and Model L, for every type.
const D = col('DM-A1'), M = col('DM-A6');
for (const [t, { functions }] of Object.entries(T)) for (const [r, code] of Object.entries(functions)) {
  const p = Object.keys(LT[t].layout).find(k => LT[t].layout[k] === code), L = LP[p], n = F[r].leadPosition;
  const bold = S.Bold.includes(n), central = L.axis === 'Central';
  ok(D(r) === L.dimensionality, `${t} ${r}: demonstrative strength equals Model L dimensionality`);
  if (central) {
    ok(D(r) === A[t].modelA[n - 1].dimensionality, `${t} ${r}: and Model A dimensionality`);
    ok(M(r) === 1 + 2 * S.Valued.includes(n) + bold, `${t} ${r}: mobilising equals Tencer's priority`);
    ok(M(r) === L.priority, `${t} ${r}: and Model L priority`);
  } else ok(M(r) + L.priority === 5 && Math.abs(M(r) - L.priority) === 1, `${t} ${r}: three and two change places`);
  // The whole difference is one point: Bold in AG-16, Pertinent in Model L.
  const pertinent = ['Salient', 'Germane'].includes(L.interest);
  ok(M(r) - bold === L.priority - pertinent, `${t} ${r}: equal once that point is set aside`);
}
// Model L's blocks A and D hold the same Model A relation for every type. In B and C, rational and irrational types swap.
const seat = {};
for (const t of Object.keys(LT)) for (const [p, code] of Object.entries(LT[t].layout)) {
  const { relation, role = '' } = MA[t][subs[code].homeType];
  ((seat[p] ??= {})[A[t].dichotomies['irrational-rational']] ??= new Set()).add(`${relation} ${role}`);
}
for (const [p, { Rational: j, Irrational: i }] of Object.entries(seat)) {
  ok(j.size === 1 && i.size === 1, `${p}: one relation for each rationality`);
  ok(([...j][0] === [...i][0]) === 'AD'.includes(p[0]), `${p}: relation is fixed in A and D, and swaps in B and C`);
}
console.log(`All ${checks} Model AG-16 checks passed.`);
