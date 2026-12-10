# Sources

The outside sources our data came from or is checked against. PokeAPI
filled most fields once. Since then the `entries/` files are the source
of truth and are fixed by hand; outside sources are only read to fill
gaps or check for differences.

## Sources we use

| Source | Site | How we read it | Used for |
| ------ | ---- | -------------- | -------- |
| PokeAPI | <https://pokeapi.co> | REST API (`https://pokeapi.co/api/v2/`) through `scripts/pokeApi/apiRequest.mjs`; downloads are kept in `scripts/pokeApi/` | First build of most collections; forms |
| Bulbapedia | <https://bulbapedia.bulbagarden.net> | MediaWiki API (`/w/api.php`) through `src/pokemon/dataSources/bulbapedia/` | Checking data (`npm run data:check -- bulbapedia <field>`); ability ids; contact moves |
| pokemondb | <https://pokemondb.net> | Page scraping with axios + cheerio in `scripts/webscraping/` | TM lists; some learnsets; name origins |

Not used yet: [Smogon](https://www.smogon.com) is noted in
`src/pokemon/notes-to-self.md` as a possible source for which abilities
Trace can't copy.

## Where each piece of data came from

| Data | Source | Built or checked by | More detail |
| ---- | ------ | ------------------- | ----------- |
| `national-dex` base data (stats, types, `info`, gender...) | PokeAPI | first build; now edited by hand | [national-dex](collections/national-dex.md) |
| `national-dex.pokedexEntries` | PokeAPI, then Bulbapedia | checked and fixed on 2026-11-24 with `data:check` | [`differences.bulbapedia.md`](../src/pokemon/pokedex/differences.bulbapedia.md) |
| `national-dex.nameOrigin` | pokemondb | [name origins](https://pokemondb.net/etymology) | [`pokedex/README.md`](../src/pokemon/pokedex/README.md) |
| `abilities` | PokeAPI | `scripts/pokeApi/abilities/getAbilities.js` | [abilities](collections/abilities.md) |
| `abilities._id` | Bulbapedia | numbered as on its [Ability](https://bulbapedia.bulbagarden.net/wiki/Ability) list | [abilities](collections/abilities.md) |
| `moves` | PokeAPI | `scripts/pokeApi/moves/getMoves.js` | [moves](collections/moves.md) |
| `moves.contact` | Bulbapedia | [Contact](https://bulbapedia.bulbagarden.net/wiki/Contact) list in `moves/CONTACT.md` | [`CONTACT.md`](../src/pokemon/moves/CONTACT.md) |
| `learnsets` | pokemondb, PokeAPI | pokemondb scraper (B2W2, 2026-11-09); PokeAPI `/pokemon/{id}` (some `za` moves, `sv` TM172–229 on 2026-11-28) | [`learnsets/README.md`](../src/pokemon/learnsets/README.md) |
| TM lists (`moves/machines-records/tms`) | pokemondb | `scripts/webscraping/scrapeTms.js` (`bw`, `swsh`, `bdsp`, `sv`, `za`) | [`machines-records/README.md`](../src/pokemon/moves/machines-records/README.md) |
| `forms/` | PokeAPI | `npm run forms:fetch`, `npm run forms:build` | [`forms/README.md`](../src/pokemon/forms/README.md) |
| `egg-groups` | PokeAPI | `egg-group/{id}` | [`egg-group/README.md`](../src/pokemon/egg-group/README.md) |
| `growth-rates` names | PokeAPI | | [`growth-rate/README.md`](../src/pokemon/growth-rate/README.md) |

## Citing a source

Use the same names and link style everywhere:

- Write the names as **PokeAPI**, **Bulbapedia** and **pokemondb**.
- Link the exact page the data came from, as `[Page](url)`, the first
  time a page mentions it, e.g. Bulbapedia's
  [Contact](https://bulbapedia.bulbagarden.net/wiki/Contact) list. For
  PokeAPI, name the endpoint instead (`/pokemon/{id}`).
- Give the date the data was fetched or checked as `YYYY-MM-DD`.
- When adding a new source, add a row to both tables above.

Comparing our data with a source is covered by the
[data sources README](../src/pokemon/dataSources/README.md).
