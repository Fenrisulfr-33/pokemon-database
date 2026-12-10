# national-dex

One document per base pokemon. Source:
`src/pokemon/pokedex/entries/{padded _id}-{key}.json` (1,025 files,
e.g. `0001-bulbasaur.json`; ids are zero-padded to the digit count of the
highest `_id`). Schema:
`src/pokemon/pokedex/schema.json`. Forms are in `src/pokemon/forms/` (see
`src/pokemon/forms/README.md`).

`pokedex/pokedex.test.js` checks that file names match `{padded _id}-{key}`,
and that `evolution` is an integer or null that points to an existing
chain containing the pokemon.

## Relations

| Field                          | Points to          |
| ------------------------------ | ------------------ |
| `abilities.normal[]`, `abilities.hidden` | `abilities._id` |
| `evolution`                    | `evolutions._id`   |
| `_id`                          | `learnsets._id` (same id) |
| `_id`                          | `form-tabs.pokemonIds[]` when it has forms |
| `pokedexNumber.{game}`         | `dexNo` in `pokedex/dexes/dexes_objects/*.json` |

## Fields

| Field            | Type             | Required | Notes |
| ---------------- | ---------------- | :------: | ----- |
| `_id`            | number           | yes | National dex number, ≥ 1. Forms use `base.NN` (`6.01`) |
| `key`            | string           | yes | Slug matching `^[a-z0-9-]+$`, e.g. `charizard`, `mr-mime` |
| `name`           | object           | yes | `english` (required, non-empty), `spanish`, `italian`, `japanese`, `chinese`, `korean`, `german`, `french`; no other keys |
| `type`           | string[]         | yes | 1–2 lowercase types in slot order, e.g. `["fire"]` |
| `abilities`      | object           | yes | `normal`: 0–2 unique `abilities._id`s in slot order (empty only for forms PokeAPI has none for); `hidden`: an `abilities._id` or `null` |
| `baseStats`      | object           | yes | `hp atk def spatk spdef spd` integers 1–255, plus `total` |
| `info`           | object           | yes | `height`: integer decimeters, ≥ 1; `weight`: integer hectograms, ≥ 0 (0 when the games show none). From PokeAPI |
| `gender`         | object           | yes | `male`, `female`: percent 0–100, or `null` when unknown or genderless; `genderless`: boolean |
| `evolution`      | integer \| null  | yes | `evolutions._id`; forms not in a chain use their base's chain; `null` when in no chain |
| `generation`     | integer          | no  | 1–9. Not filled in for every entry yet |
| `evs`            | object           | yes | Only stats that give EVs, each 0–3, e.g. `{spatk: 3}` |
| `eggGroups`      | integer[]        | yes | `egg-groups._id`s, e.g. `[1, 7]`. Empty, or holding `null`, while not filled in |
| `species`        | string           | yes | e.g. `Flame Pokémon`. Empty for a few new entries |
| `catchRate`      | integer \| null  | yes | 0–255 |
| `baseFriendship` | integer \| null  | yes | 0–255 |
| `baseExp`        | integer \| null  | no  | ≥ 0. Not filled in for every entry yet |
| `growthRate`     | integer          | yes | `growth-rates._id`, 1–6 (1 Slow, 2 Medium Slow, 3 Medium Fast, 4 Fast, 5 Erratic, 6 Fluctuating) |
| `eggCycles`      | integer \| null  | yes | ≥ 0. 0 for a few new entries |
| `nameOrigin`     | array            | yes | `[[word, meaning]]` pairs in display order; `meaning` may be empty until filled in |
| `pokedexEntries` | object[]         | yes | One `{gameKey: text}` per entry, in game order. Keys match `^[a-z0-9]+$`; text is non-empty |
| `pokedexNumber`  | object           | no  | **Added on upload**: `{game: dexNo}` |
| `moves`          | object           | no  | **Added on upload** by `pokedex/helpers.js`, keyed by game |
| `gameDropDown`   | object[]         | no  | **Added on upload** by `pokedex/helpers.js` |

Each `pokedexEntries` key is a game key from
[`KEYS.md`](../../src/pokemon/KEYS.md): a single game (`go`), a
version group (`rb`), or games from the same group (`dpp`). Games from
different groups get separate entries, even when the text is the same
(`x` and `or`).

`info.height` and `info.weight` are PokeAPI units. Display formulas are
in `src/pokemon/pokedex/README.md`.

`pokedexNumber` is not stored in the files. `pokedex/upsert.js` runs
`AssignPokedexNumbers.js`, which looks the pokemon up by `pokemonId` in
each regional dex in `pokedex/dexes/dexes_objects/` and records its
`dexNo` per game.

## Example

```json
{
    "_id": 6,
    "key": "charizard",
    "name": { "english": "Charizard", "japanese": "リザードン" },
    "type": ["fire", "flying"],
    "abilities": { "normal": [66], "hidden": 94 },
    "baseStats": {
        "hp": 78, "atk": 84, "def": 78,
        "spatk": 109, "spdef": 85, "spd": 100, "total": 534
    },
    "evolution": 2,
    "generation": 1,
    "evs": { "spatk": 3 },
    "pokedexEntries": [
        { "rb": "Spits fire..." }
    ]
}
```

(Trimmed; real documents have every field in the table.)
