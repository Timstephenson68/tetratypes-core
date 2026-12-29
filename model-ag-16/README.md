# Model AG-16

Model AG-16 is the work of **Jared Vaughan**. It splits each of Model A's eight functions in two, by asking which partner the element is working with, and names the sixteen results after the relations between types. Each function has 64 scores from one to four, which makes 1,024. They are recorded here with his permission (December 2026).

This folder records the model as data so that it can be checked. It is not an official release, and any errors in it are TetraTypes' own.

## Credits

- **Jared Vaughan**: the model, its rules and its charts.
- **Aušra Augustinavičiūtė**: Model A and the relations it is built on.
- **Churyumov, Bukalov and Ibrahim Tencer**: using the relations as functions before him, by Jared's account.
- **Ibrahim Tencer**: the priority formula for Model A's eight functions, which Jared's Mobilising scores extend. Also, with **Yuri Minaev**, the second set of dichotomies.
- **Victor Gulenko and Varlawend**: the names Tensioned, Excitable, Energetic and Impressionable, by Jared's account.
- **Kimani White and Aleesha Lowry**: Model L, from which Jared adapted the way of counting. The pairings are written in Model L's notation so that the two models can be compared: `Ne(T.)` is extraverted intuition working with logic.

## Files

| File | Contents |
|---|---|
| `sets.json` | The fourteen groups of four Model A positions that the rules use |
| `functions.json` | The sixteen functions: the position of the element, the position of its partner, and the matching relation in `../data/relations.json` |
| `columns.json` | The 64 columns, in four tables of sixteen, each with the rule that scores it |
| `scores.json` | The 1,024 scores. One table serves every type |
| `types.json` | Which pairing fills each function, for all sixteen types |

## How a score is counted

Every function gets one point for existing.

In the three *partnered* tables, three more questions are worth a point each:

1. Is the element's position in the table's base set? The base is Accepting, Conscious or Bold.
2. Is the element's position in the column's set, such as Strong or Valued?
3. Is its partner's position in that set too? As **information**, the partner has the opposite attitude. As **energy**, it has the same one.

In the Leading and Role table only the element's own position counts: one point for the first set, and two for the second.

The scores belong to the relations, so they are the same for every type. A type only decides which pairing sits in which function.

## Beside Model A and Model L

Use the demonstrative chart for this: `DM-A1` for strength, and `DM-A6` (valued, as information) for priority. Do not average the charts and call the result strength.

- **Strength.** It equals Model A's dimensionality for one half of each function, and Model L's for all sixteen.
- **Priority.** On Model A's own eight, Tencer, AG-16 and Model L all give the same numbers. On the other eight, AG-16 and Model L swap threes and twos. The whole difference is one point, which AG-16 gives to Bold functions and Model L gives to Pertinent positions. Bold and Pertinent coincide in Model A's eight.

AG-16 keeps Augustinavičiūtė's relations and Tencer's bold rule for all sixteen functions. Model L keeps neither in blocks B and C: its relations there change places for rational types, and its last point for priority follows pertinence. Which is the better way to extend Model A is still open.

## Tests

`../test/model-ag-16.test.js` recalculates all 1,024 scores from the rules for each of the sixteen types, compares four columns with Jared's own chart for the ILE, and tests every statement in the section above. The layouts for the other fifteen types follow from his rules. He has not reviewed them one by one.

These are the model's numbers, not measurements of people.
