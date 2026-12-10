# moves

One document per move. Source:
`src/pokemon/moves/entries/{_id}-{key}.json` (919 files).
Schema: `src/pokemon/moves/schema.json`. `_id` is the PokeAPI id.

## Relations

Moves don't point anywhere. They are referenced by:

| From                                | Field              |
| ----------------------------------- | ------------------ |
| `learnsets.{game}.{method}[][last]` | `moves._id`        |
| `competitive` (not uploaded)        | `moves.key`        |

There is no list of pokemon on a move. To find who learns a move, search
`learnsets` for tuples ending in the move's `_id`.

## Fields

| Field           | Type            | Required | Notes |
| --------------- | --------------- | :------: | ----- |
| `_id`           | integer         | yes | PokeAPI move id, ≥ 1 |
| `key`           | string          | yes | Slug matching `^[a-z0-9-]+$`, e.g. `pound` |
| `name`          | object          | yes | `{language: name}` for every PokeAPI language; `english` required. Values non-empty |
| `type`          | string          | yes | One of the 18 lowercase types, e.g. `normal` |
| `category`      | string          | yes | `physical`, `special` or `status` |
| `contest`       | string \| null  | yes | `cool`, `beauty`, `cute`, `smart`, `tough` or `null` |
| `pp`            | integer         | yes | 1–64 |
| `power`         | integer \| null | yes | 0–255; `null` for variable or no power |
| `accuracy`      | integer \| null | yes | 0–100; `null` for moves that never miss |
| `contact`       | boolean         | yes | `true` for moves in `moves/CONTACT.md` |
| `generation`    | integer         | yes | Generation introduced, 1–9 |
| `priority`      | integer         | yes | -7 to 5 |
| `target`        | string          | yes | PokeAPI target slug, e.g. `selected-pokemon` (16 allowed values in the schema) |
| `meta`          | object \| null  | yes | PokeAPI meta: `category`, `ailment`, `minHits`, `maxHits`, `minTurns`, `maxTurns`, `drain`, `healing`, `critRate`, `ailmentChance`, `flinchChance`, `statChance`. `null` for 92 gen 8–9 moves |
| `changes`       | object          | yes | `{gameKey: values before that game}`; each value has at least one of `accuracy`, `power`, `pp`, `effectChance`, `type`, `effect` |
| `effectChanges` | object          | yes | `{language: {gameKey: older effect text}}` |
| `flavorText`    | object          | yes | `{language: {gameKey: in-game text}}` |
| `effect`        | object          | yes | `full`, `shortEffect` (English); empty for moves 827–919 |

Game keys come from `src/pokemon/constants/GAME_KEYS.js`. The format is
built by `scripts/pokeApi/moves/getMoves.js`; see
`src/pokemon/moves/README.md`.

## Example

```json
{
    "_id": 33,
    "key": "tackle",
    "name": { "english": "Tackle", "japanese": "たいあたり" },
    "type": "normal",
    "category": "physical",
    "contest": "tough",
    "pp": 35,
    "power": 40,
    "accuracy": 100,
    "contact": true,
    "generation": 1,
    "priority": 0,
    "target": "selected-pokemon",
    "meta": {
        "category": "damage",
        "ailment": "none",
        "minHits": null,
        "maxHits": null,
        "minTurns": null,
        "maxTurns": null,
        "drain": 0,
        "healing": 0,
        "critRate": 0,
        "ailmentChance": 0,
        "flinchChance": 0,
        "statChance": 0
    },
    "changes": {
        "bw": { "accuracy": 95, "power": 35 },
        "sm": { "power": 50 }
    },
    "effectChanges": {},
    "flavorText": {
        "english": { "gs": "A full-body charge attack." }
    },
    "effect": {
        "full": "Inflicts regular damage.",
        "shortEffect": "Inflicts regular damage with no additional effect."
    }
}
```

## Tests

`moves/moves.test.js` checks the entries (file names, unique ids, keys
and names, game keys, learnset references, `CONTACT.md`, power and
`meta`). `moves/moves.schema.test.js` checks that the schema rejects
malformed entries.
