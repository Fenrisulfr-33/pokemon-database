# Growth Rates

One file per growth rate, `entries/{_id}-{key}.json`. Uploaded to the
`growth-rates` collection. Names by language come from PokeAPI; PokeAPI
calls Medium Fast "medium".

## Fields

| Field     | Type     | Required | Notes |
| --------- | -------- | :------: | ----- |
| `_id`     | integer  | yes | ≥ 1; `growthRate` in `pokedex/entries` and `forms/` points here |
| `key`     | string   | yes | English name in lowercase, matching `^[a-z0-9-]+$` (`medium-fast`) |
| `name`    | object   | yes | `{language: name}`; `english` required. Values non-empty |
| `formula` | string   | yes | Non-empty LaTeX formula for the experience needed at level x |
| `levels`  | object[] | yes | Exactly 100 `{level, experience}` objects: `level` 1–100, `experience` integer ≥ 0 |
| `pokemon` | number[] | yes | `_id`s of every pokemon and form with this growth rate, lowest first. Don't edit by hand; run `npm run growth-rate:update-pokemon` after changing a `growthRate` |

## Commands

- `npm test -- growth-rate` - schema and data checks
- `npm run growth-rate:update-pokemon` - rebuild the `pokemon` arrays
- `MONGO_ENV=dev npm run upsert:growth-rate` - upload
