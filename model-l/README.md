# Model L

Model L is the work of **Kimani White and Aleesha Lowry**. It extends Model A from eight functions to sixteen by splitting each information element into two sub-elements, one per capacity, and adding eight "radial" positions to Model A's eight "central" ones. The names of sub-elements, positions, blocks, groups and relations in these files are theirs.

This folder records the model as data so that it can be checked. It is not an official release, and any errors in it are TetraTypes' own.

## Sources

- Kimani White, *Socionics: Model-L* (booklet, 2025): sub-elements, positions and their groupings.
- Kimani White and Aleesha Lowry, *Socionics Tweaks*: worked layouts for SLI and LSI (section 9), function dichotomies (9.b, tables by Andrew Joynton), dimensionality and priority (11; the priority parameter is Ibrahim Tencer's), and intertype relations (12).

## Files

| File | Contents |
|---|---|
| `subelements.json` | The sixteen sub-elements, for example `Ne(T.)` Ideation: parent element, capacity (Mind, Body, Aura, Spirit) and the type whose base it is |
| `positions.json` | The sixteen positions A1 to D4: name, block, capacity, axis, current, vergence, interest, ensemble, occupation, array, dimensionality, priority and demand |
| `types.json` | Each type's capacities and full sixteen-position layout |
| `relations.json` | All 256 pairings: the position in A's layout that holds B's base, and the relation's name |

## How the layouts are built

Each layout is derived from the type's Model A stack in `../data/types.json`:

- **A and D** hold the Model A elements: A1–A4 are Model A positions 1, 2, 7 and 8, and D1–D4 are positions 3, 4, 5 and 6.
- **B** takes A's rational element and D's irrational element; **C** takes A's irrational element and D's rational one.
- Position *k* has the same attitude in every ordinal.
- Each element becomes the sub-element belonging to its ordinal's capacity.

`../test/model-l.test.js` checks the result against everything Kimani publishes:

- the full SLI and LSI layouts, and the ILE example in section 7
- every position's groupings, recomputed from the function dichotomies
- dimensionality, priority and demand, recomputed from those groupings
- the four-code of every one of the 256 relations, and their symmetry.

## Relation to Model A

Every Model L relation fixes a Model A relation once the first type's rationality is known. The central relations map directly. The radial ones swap with rationality:

| Model L | Irrational first type | Rational first type |
|---|---|---|
| B1 Conferring | Business | Kindred |
| C1 Moderating | Kindred | Business |
| B3 Compensatory | Semi-duality | Illusionary |
| C3 Catalyzing | Illusionary | Semi-duality |
| B2 Collaborating / C2 Rectifying | Supervision | Supervision |
| B4 Augmenting / C4 Galvanizing | Benefit | Benefit |
