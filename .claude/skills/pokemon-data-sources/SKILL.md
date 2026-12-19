---
name: pokemon-data-sources
description: Look up, fill in, verify or compare pokemon data against
  outside sources (Bulbapedia, PokeAPI). Records every difference
  (missing data and mismatches) in a differences.<source>.md table for
  the user to accept or reject, then applies the accepted rows. Use when
  the user asks to check, verify, compare, cross-reference, look up,
  fetch or fill in data from Bulbapedia or PokeAPI, asks which source to
  trust, mentions a differences file, or asks to apply decisions from
  one. Also covers adding a new source or field to the checker.
---

# Pokemon data sources

We get and check data against outside sources. Every job is one of:

- **Verify**: compare what we have with a source and list mismatches.
- **Fill in**: find values we're missing. These are just `missing`
  rows in the same report, so they get reviewed like any other change.
- **Look up**: answer a one-off question ("what's Garchomp's base
  Speed on PokeAPI?") without touching data.

## Rules (every source)

- **Never edit entry data straight from a source.** Every change,
  including filling a blank, goes to `differences.<source>.md` first.
- Only apply rows the user marked `accept` (in the file, or by telling
  you which rows; then write `accept` into those rows yourself).
- Don't apply locked fields (`src/pokemon/pokedex/locks/locks.json`).
  `data:apply` refuses them; don't work around it.
- One-off lookups are read-only. If a lookup turns up a difference,
  tell the user and offer to run the check; don't fix it by hand.

Code: `src/pokemon/dataSources/` (see its `README.md`).

## Which source to trust

When sources disagree, the preferred one wins unless the user says
otherwise. Say which source you trusted when you summarise.

| Field                        | Preferred  | Secondary  |
| ---------------------------- | ---------- | ---------- |
| `pokedexEntries`             | Bulbapedia | -          |
| `baseStats`, `evs`           | PokeAPI    | Bulbapedia |
| `info.height`, `info.weight` | PokeAPI    | Bulbapedia |
| `catchRate`, `baseFriendship`| PokeAPI    | Bulbapedia |
| `baseExp`                    | PokeAPI    | Bulbapedia |
| `type`                       | Bulbapedia | PokeAPI    |
| `abilities`                  | Bulbapedia | PokeAPI    |

Bulbapedia wins on text, and on anything that changed between
generations or that PokeAPI is slow to update (new games). PokeAPI wins
on plain numbers. For a field not listed, ask the user.

## Sources

Read the file for the source you're using:

- **Bulbapedia**: [bulbapedia.md](bulbapedia.md). Wikitext species
  pages. Supports `pokedexEntries`.
- **PokeAPI**: [pokeapi.md](pokeapi.md). JSON API. Build scripts and
  lookups now; checker fields are in progress.

## Workflow (every source)

1. **Check**: `npm run data:check -- <source> <field>` (add `--refresh`
   to re-download). It rewrites `<entity>/differences.<source>.md` and
   keeps existing `accept`/`reject` decisions by row ID.
2. **Summarise** for the user: counts per kind, rows that look like
   real errors versus source quirks, and anything that looks like a
   parser problem (fix the parser and re-run). Give the report's path.
   Don't apply in the same turn unless they already said which rows.
3. **Apply**: `npm run data:apply -- <source> <field>`. It changes only
   the affected lines, keeps line endings, checks the JSON parses, then
   re-runs the check so applied rows drop out of the report.
4. **Verify** as CLAUDE.md says: `npm test` (compare against
   `docs/known-issues.md`; add no failures; it includes the schema
   check), and `git diff` touching only that field.
5. Record anything left unresolved in `docs/known-issues.md`.

If both sources have reports for the same field, compare them against
the table above before recommending which rows to accept.

## Adding a source or field

1. Ask the user which source and section/endpoint is the source of
   truth, how mismatches should be described, and where the field goes
   in the table above.
2. Follow "Adding a field" in that source's file. A new source also
   needs `<source>/<source>Source.js` (`sourceName`, `sourceLabel`,
   `fields`, `loadSourceData(records, { refresh })` returning
   `{ dataByFile, notFound }`), registered in `core/sources.js`.
3. Write Jest tests next to the code, run the check, and review the
   report with the user before applying.
4. Update this skill, the source's file, and
   `src/pokemon/dataSources/README.md`.
