# PokeAPI

JSON API at `https://pokeapi.co/api/v2/`. Preferred for plain numbers
(see the table in SKILL.md). Field mapping notes live in
`src/pokemon/pokeApi/POKE_API.md`.

## Status

- **Checker**: in progress. There is no `pokeapi` source in
  `src/pokemon/dataSources/` yet, so `data:check -- pokeapi ...` fails.
  Don't write PokeAPI values into entries by hand while it's missing;
  list what you found and tell the user.
- **Build scripts** (existing, in `src/pokemon/pokeApi/`): generate
  data from PokeAPI, e.g. `buildPokemon.mjs`, `buildMoves.mjs`,
  `buildAbilities.mjs`, and `npm run forms:fetch` / `forms:build`.
  They write their own output folders, not the upload `entries/`. Ask
  before running one, and don't copy their output into `entries/`
  without going through a differences report.

## Looking something up

For a one-off question, fetch the endpoint and answer; don't edit data.
`src/pokemon/pokeApi/apiRequest.mjs` exports `fetchData(endpoint)`.
Don't ask the user to run `node -e` commands.

| Need                                   | Endpoint                         |
| -------------------------------------- | -------------------------------- |
| Stats, EVs, types, abilities, height, weight, base exp | `pokemon/{id or name}` |
| Catch rate, base friendship, growth rate, egg groups | `pokemon-species/{id}` |
| Ability details                        | `ability/{id or name}`           |
| Move details                           | `move/{id or name}`              |

## Planned checker fields

All read `src/pokemon/pokedex/entries` and report to
`src/pokemon/pokedex/differences.pokeapi.md`.

| Field group                         | Endpoint                     | Notes                                                   |
| ----------------------------------- | ---------------------------- | ------------------------------------------------------- |
| `baseStats`, `evs`                  | `pokemon/{id}` `stats`       | `base_stat` and `effort`; recompute `total`             |
| `info.height`, `info.weight`        | `pokemon/{id}`               | Same units as ours (decimetres, hectograms)             |
| `catchRate`, `baseFriendship`, `baseExp` | `pokemon-species/{id}`, `pokemon/{id}` | `capture_rate`, `base_happiness`, `base_experience` |
| `type`, `abilities`                 | `pokemon/{id}`               | Map PokeAPI ability names to our ability IDs            |

PokeAPI keeps only current-generation values, so a mismatch can be an
old-generation value on our side, or PokeAPI lagging behind a new game.
Note that on the row and check against Bulbapedia (the secondary
source) before recommending a decision.
