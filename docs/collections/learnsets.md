# learnsets

The moves each pokemon can learn, by game and learn method. Source:
`src/pokemon/learnsets/entries/{_id}-{key}.json` (1,092 files), where
`key` is the pokedex or form entry's `key` (`learnsets.test.js` checks
this).
Uploaded by `npm run upsert:learnsets`. Schema:
`src/pokemon/learnsets/schema.json`, checked by
`learnsets.test.js` (`npm test`).

This is the join between pokemon and moves: it stores only ids, and the
server fills in move details from `moves`.

## Relations

| Field                         | Points to          |
| ----------------------------- | ------------------ |
| `_id`                         | `national-dex._id`, or `forms/` `_id` for a form (1:1) |
| last value of every tuple     | `moves._id`        |

## Fields

| Field       | Type   | Required | Notes |
| ----------- | ------ | :------: | ----- |
| `_id`       | number | yes | `national-dex._id`, ≥ 1, or a `forms/` `_id` (`3.01`) |
| `<gameKey>` | object | no  | One of the 22 game keys below. Holds at least one method key; each method holds at least one tuple |

Only `_id` and game keys are allowed. Tuple values:

| Value        | Type    | Notes |
| ------------ | ------- | ----- |
| `level`      | integer | ≥ 1 |
| `tmNumber`, `trNumber` | integer | ≥ 0 (TM00 and TR00 exist) |
| `hmNumber`   | integer | ≥ 1 |
| `generation` | integer | 1–9 |
| `methodKey`  | string  | How it was learned in the earlier stage or game: `lv`, `tm`, `hm`, `tu`, `eg`, `ev`, `pe` or `sp` |
| `note`       | string  | Non-empty; the original event or form text |
| `moveId`     | integer | `moves._id`, ≥ 1; always the last value |

## Shape

```text
{
    _id: pokemonId,
    <gameKey>: {
        <methodKey>: [ [ ...extra info, moveId ], ... ]
    }
}
```

- `gameKey`: `rb ye gs cr rs em frlg dp pt hgss bw b2w2 xy oras sm usum
  lgpe swsh bdsp la sv za` (from `KEYS.md`). Games the pokemon isn't in
  are left out.
- `methodKey`: how the move is learned. Empty methods are left out.
- `moveId` is **always the last value** in a tuple.

| Key   | Method               | Tuple                             |
| ----- | -------------------- | --------------------------------- |
| `lv`  | level-up             | `[level, moveId]`                 |
| `tm`  | technical machine    | `[tmNumber, moveId]`              |
| `hm`  | hidden machine       | `[hmNumber, moveId]`              |
| `tr`  | technical record     | `[trNumber, moveId]`              |
| `eg`  | egg                  | `[moveId]`                        |
| `tu`  | tutor                | `[moveId]`                        |
| `ev`  | evolution            | `[moveId]`                        |
| `rm`  | reminder             | `[moveId]`                        |
| `spm` | special moves (LGPE) | `[moveId]`                        |
| `pe`  | pre-evolution        | `[methodKey, moveId]`             |
| `to`  | transfer only        | `[generation, methodKey, moveId]` |
| `sp`  | special / event      | `[note, moveId]`                  |
| `zc`  | Zygarde Cube         | `[moveId]`                        |
| `lbe` | Light Ball breeding  | `[moveId]`                        |
| `fc`  | on form change       | `[moveId]`                        |

The full method reference (which games use which keys, where the data
came from) is in
[`src/pokemon/learnsets/README.md`](../../src/pokemon/learnsets/README.md).

## Example

```json
{
    "_id": 1,
    "rb": {
        "lv": [[1, 45], [1, 33], [7, 73], [13, 22]],
        "hm": [[1, 15]],
        "tm": [[3, 14], [6, 92]]
    }
}
```

Bulbasaur learns move `45` (Growl) at level 1 in Red/Blue, and TM03
gives it move `14` (Swords Dance).
