// Checks the Model L data against Kimani White's published rules and worked examples.
// Run: node test/model-l.test.js
const assert = require('assert');
const A = require('../data/types.json');
const MA = require('../data/relations.json').matrix;
const subs = require('../model-l/subelements.json');
const pos = require('../model-l/positions.json');
const T = require('../model-l/types.json');
const { matrix: R } = require('../model-l/relations.json');
let checks = 0;
const ok = (c, m) => { assert(c, m); checks++; };
const P = Object.keys(pos);

// Published worked examples (Socionics Tweaks, sections 7 and 9).
const published = {
  SLI: { A1: 'Si(T.)', A4: 'Ti(S.)', A2: 'Te(S.)', A3: 'Se(T.)', B1: 'Ni(T.)', B4: 'Ti(N.)', B2: 'Te(N.)', B3: 'Ne(T.)',
         C1: 'Si(F.)', C4: 'Fi(S.)', C2: 'Fe(S.)', C3: 'Se(F.)', D1: 'Ni(F.)', D4: 'Fi(N.)', D2: 'Fe(N.)', D3: 'Ne(F.)' },
  LSI: { A1: 'Ti(S.)', A4: 'Si(T.)', A2: 'Se(T.)', A3: 'Te(S.)', B1: 'Ti(N.)', B4: 'Ni(T.)', B2: 'Ne(T.)', B3: 'Te(N.)',
         C1: 'Fi(S.)', C4: 'Si(F.)', C2: 'Se(F.)', C3: 'Fe(S.)', D1: 'Fi(N.)', D4: 'Ni(F.)', D2: 'Ne(F.)', D3: 'Fe(N.)' },
};
for (const [t, lay] of Object.entries(published)) for (const [p, s] of Object.entries(lay)) ok(T[t].layout[p] === s, `${t} ${p}: published ${s}, file ${T[t].layout[p]}`);
const ile = T.ILE.layout, at = (lay, s) => Object.keys(lay).find(p => lay[p] === s);
ok(at(ile, 'Fi(S.)') === 'D2' && pos.D2.dimensionality === 1, 'ILE: Animus is 1d Vulnerable');
ok(pos[at(ile, 'Fi(N.)')].dimensionality === 2, 'ILE: Soul is 2d');

// Every layout.
const ordinalOfModelA = { A1: 1, A2: 2, A3: 7, A4: 8, D1: 3, D2: 4, D3: 5, D4: 6 };
for (const [t, v] of Object.entries(T)) {
  const vals = Object.values(v.layout);
  ok(vals.length === 16 && new Set(vals).size === 16 && vals.every(s => subs[s]), `${t}: sixteen distinct sub-elements`);
  ok(subs[v.layout.A1].homeType === t, `${t}: base is its own sub-element`);
  for (const [p, n] of Object.entries(ordinalOfModelA)) ok(subs[v.layout[p]].element === A[t].modelA[n - 1].element, `${t} ${p}: matches Model A position ${n}`);
  for (const p of P) ok(subs[v.layout[p]].capacity === v.capacities[pos[p].capacity], `${t} ${p}: sub-element sits in its ordinal's capacity`);
  for (const k of [1, 2, 3, 4]) {
    const att = ['A', 'B', 'C', 'D'].map(o => subs[v.layout[o + k]].element[1]);
    ok(new Set(att).size === 1, `${t}: position ${k} has one attitude across all ordinals`);
  }
}

// Positions: tetrachotomies from the function dichotomies (Tweaks 9.b), dimensionality and priority (11.a, 11.b).
for (const p of P) {
  const o = p[0], n = +p[1], AD = 'AD'.includes(o), lo = n <= 2, odd = n % 2 === 1, x = pos[p];
  const fore = 'AB'.includes(o), facile = 'AC'.includes(o), bold = n === 1 || n === 4;
  const primary = (o === 'A' && lo) || (o === 'D' && !lo), compl = (o === 'B' && lo) || (o === 'C' && !lo);
  const supp = (o === 'B' && !lo) || (o === 'C' && lo);
  const favored = primary || compl, prevalent = primary || supp, pertinent = AD ? bold : !bold;
  ok(x.axis === (AD ? 'Central' : 'Radial'), `${p}: axis`);
  ok(x.current === (primary ? 'Primary' : compl ? 'Complementary' : supp ? 'Supplementary' : 'Ancillary'), `${p}: current`);
  ok(x.vergence === (AD ? (lo ? 'Overt' : 'Tacit') : (lo ? 'Apparent' : 'Persistent')), `${p}: vergence`);
  ok(x.ensemble === (AD ? (odd ? 'Necessitating' : 'Supplying') : (odd ? 'Accepting' : 'Producing')), `${p}: ensemble`);
  ok(x.interest === (AD ? (bold ? 'Salient' : 'Tangential') : (bold ? 'Adjunct' : 'Germane')), `${p}: interest`);
  const emph = (o === 'A' || o === 'B') ? odd : !odd, directive = (o === 'A' || o === 'C') ? odd : !odd;
  ok(x.array === (AD ? (emph ? 'Governing' : 'Compliant') : (emph ? 'Accommodating' : 'Facilitating')), `${p}: array`);
  const cons = (o === 'A' || o === 'B') ? bold : !bold, imm = (o === 'A' || o === 'C') ? bold : !bold;
  ok(x.occupation === (AD ? (cons ? 'Engrossing' : 'Attendant') : (cons ? 'Peripheral' : 'Collateral')), `${p}: occupation`);
  ok(x.dimensionality === 1 + fore + facile + bold, `${p}: dimensionality`);
  ok(x.priority === 1 + pertinent + favored + prevalent, `${p}: priority`);
  ok(x.demand === x.priority - x.dimensionality, `${p}: demand`);
  if (!AD) ok(x.dimensionality + x.priority === 5, `${p}: radial d+p = 5`);
}

// Relations (Tweaks section 12).
const four = { A1: '1111', A2: '0110', D3: '0001', D4: '1000', D1: '1001', D2: '0000', A3: '0111', A4: '1110',
  B1: '1011', B2: '0010', C3: '0101', C4: '1100', C1: '1101', C2: '0100', B3: '0011', B4: '1010' };
const letters = t => { const d = A[t].dichotomies; return [d['extravert-introvert'], d['intuitive-sensing'], d['logical-ethical'], d['irrational-rational']]; };
const toModelA = {};
for (const a of Object.keys(T)) for (const b of Object.keys(T)) {
  const r = R[a][b];
  ok(T[a].layout[r.position] === T[b].layout.A1, `${a}->${b}: position holds B's base`);
  ok(R[b][a].position === r.position, `${a}<->${b}: symmetric`);
  const code = letters(a).map((x, i) => x === letters(b)[i] ? 1 : 0).join('');
  ok(code === four[r.position], `${a}->${b}: four-code ${code} vs ${four[r.position]}`);
  const key = r.position + (A[a].dichotomies['irrational-rational'] === 'Rational' ? ' (rational A)' : ' (irrational A)');
  (toModelA[key] = toModelA[key] || new Set()).add(MA[a][b].relation);
  if (r.position === 'D3') ok(MA[a][b].relation === 'Duality', `${a}->${b}: Model L dual is Model A dual`);
}
// A Model L relation fixes the Model A relation once A's rationality is known.
for (const [p, s] of Object.entries(toModelA)) ok(s.size === 1, `${p}: maps to one Model A relation (${[...s]})`);
console.log(`All ${checks} checks passed.`);
console.log('Model L position -> Model A relation:', Object.fromEntries(Object.entries(toModelA).map(([k, v]) => [k, [...v][0]])));
