# Egg Groups

One file per egg group, `entries/{_id}-{key}.json`. Uploaded to the
`egg-groups` collection. Everything comes from PokeAPI `egg-group/{id}`.
PokeAPI's own keys differ from the english names (`humanshape` is
Human-Like, `plant` is Grass, `ground` is Field, `indeterminate` is
Amorphous, `no-eggs` is Undiscovered); `key` follows the english name.

## Fields

| Field     | Type      | Required | Notes |
| --------- | --------- | :------: | ----- |
| `_id`     | integer   | yes | PokeAPI egg-group id, ≥ 1; `eggGroups` in `pokedex/entries` and `forms/` points here |
| `key`     | string    | yes | English name in lowercase, matching `^[a-z0-9-]+$` (`water-1`) |
| `name`    | object    | yes | `{language: name}`; `english` required. Values non-empty |
| `pokemon` | integer[] | yes | `national-dex._id`s from PokeAPI `pokemon_species`, lowest first. Base species only, no forms |

## Commands

- `npm test -- egg-group` - schema and data checks
- `MONGO_ENV=dev npm run upsert:egg-group` - upload
