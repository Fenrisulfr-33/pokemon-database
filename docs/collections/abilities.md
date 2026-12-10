# abilities

One document per ability. Source:
`src/pokemon/abilities/entries/{_id}-{key}.json` (317 files), built from
PokeAPI by `scripts/pokeApi/abilities/getAbilities.js`.
Schema: `src/pokemon/abilities/schema.json`.

`_id` is the in-game ability id, as numbered on Bulbapedia's
[Ability](https://bulbapedia.bulbagarden.net/wiki/Ability) list. It
matches PokeAPI's id up to 298 only. Ids 314 and 317 are unused. As One
(266, 267) and Embody Aspect (301–304, one per Ogerpon mask) have one
id per form, so their keys add the form: `as-one-glastrier`,
`embody-aspect-teal`.

## Relations

| Field                                  | Points to          |
| -------------------------------------- | ------------------ |
| `pokemonWithAbility.{normal,hidden}[]` | `national-dex._id`, `forms/` `_id` |

The reverse link is `abilities.{normal[],hidden}` in `pokedex/entries`
and in the full forms in `forms/` (visual forms share their base's
abilities, so they aren't listed). `pokemonWithAbility` is built from
those, so after changing a pokemon's or form's abilities run
`node src/pokemon/abilities/updatePokemonWithAbility.js` instead of
editing ability files by hand. Lists are sorted by id, one id per line.
An ability no pokemon has gets the field only once a pokemon uses it.

## Fields

| Field                | Type    | Required | Notes |
| -------------------- | ------- | :------: | ----- |
| `_id`                | integer | yes | In-game ability id, ≥ 1 |
| `key`                | string  | yes | Slug matching `^[a-z0-9-]+$`, e.g. `stench` |
| `name`               | object  | yes | `{language: name}`; `english` required, non-empty |
| `generation`         | integer | yes | Generation introduced, 1–9 |
| `effect`             | object  | yes | `shortEffect`, `full`: non-empty English text |
| `effectChanges`      | object  | no  | `{language: {gameKey: older effect text}}` |
| `flavorText`         | object  | no  | `{language: {gameKey: in-game text}}` |
| `pokemonWithAbility` | object  | no  | `normal`, `hidden`: unique `national-dex` and `forms/` `_id`s. Built by `updatePokemonWithAbility.js` |

Language keys are listed in `scripts/pokeApi/abilities/README.md`.
Game keys come from `GAME_KEYS` in `src/pokemon/constants/GAME_KEYS.js`.

## Example

```json
{
    "_id": 1,
    "key": "stench",
    "name": { "english": "Stench", "french": "Puanteur" },
    "generation": 3,
    "effect": {
        "shortEffect": "Has a 10% chance of making target Pokémon flinch...",
        "full": "This Pokémon's damaging moves have a 10% chance..."
    },
    "effectChanges": {
        "english": { "bw": "Has no effect in battle." }
    },
    "flavorText": {
        "english": { "rs": "Helps repel wild POKéMON." }
    },
    "pokemonWithAbility": {
        "normal": [88, 89, 434, 435, 568, 569],
        "hidden": [44, 109, 110]
    }
}
```
