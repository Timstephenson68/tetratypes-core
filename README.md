# tetratypes-core

The Model A, Model L and Model AG-16 reference data behind [TetraTypes](https://tetratypes.org.uk), an independent socionics site. Every typing in the TetraTypes database takes its function stacks and intertype relations from these files, never from an AI model's memory.

The data uses letter codes and classical socionics names throughout.

## Files

| File | Contents |
|---|---|
| `data/elements.json` | The eight information elements: code, classical name, symbol, attitude, rationality, static or dynamic |
| `data/types.json` | The sixteen types: classical name and pseudonym, quadra, club, temperament, all fifteen Reinin dichotomies, and the full Model A with block, function and dimensionality for each position |
| `data/relations.json` | All 256 intertype pairings. `matrix[A][B]` gives A's relation to B; Supervision and Benefit carry the role A plays |
| `data/dichotomies.json` | The four Jungian and eleven Reinin dichotomies, each defined as a product of the four base values |
| `data/groups.json` | Quadras, clubs and temperaments |

## Tests

```
npm test
```

The tests check the data against Model A itself, not against another table:

- every stack follows from its leading and creative elements (role, vulnerable, super-id and id positions)
- every relation follows from where the other type's leading and creative elements sit in the first type's model, for all 256 pairings
- every relation is consistent in both directions

## Cross-check

The function stacks, all 256 relations and the Reinin dichotomies match Spencer Stern's [socionics-core](https://github.com/sstern42/socionics-core) (Socionics Insight) exactly. The two data sets were built independently.

## Model L

The `model-l` folder records Kimani White and Aleesha Lowry's Model L: sixteen sub-elements, sixteen positions, every type's layout and all 256 relations, derived from the Model A data and tested against their published examples. See [model-l/README.md](model-l/README.md).

## Model AG-16

The `model-ag-16` folder records Jared Vaughan's Model AG-16, with his permission: sixteen functions named after the relations between types, his scoring rules, all 1,024 scores and every type's layout, tested against his own chart and compared with Model A and Model L. See [model-ag-16/README.md](model-ag-16/README.md).

## Licence

MIT. TetraTypes is independent and not affiliated with any socionics school or organisation.
