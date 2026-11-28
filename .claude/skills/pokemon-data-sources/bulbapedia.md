# Bulbapedia

Our most reliable source for text. Code:
`src/pokemon/dataSources/bulbapedia/`. Source name: `bulbapedia`
(`bulbapedia:check` / `bulbapedia:apply` are shortcuts).

## Supported fields

| Field            | Entries checked                            | Report                                          |
| ---------------- | ------------------------------------------ | ----------------------------------------------- |
| `pokedexEntries` | `src/pokemon/pokedex/entries` (base forms) | `src/pokemon/pokedex/differences.bulbapedia.md` |

## Checking

`npm run data:check -- bulbapedia <field>`

- Pages are cached in `src/pokemon/dataSources/bulbapedia/.cache/`
  (git-ignored), by entry file name. Add `--refresh` to re-download
  every page, e.g. after a new game's data lands on Bulbapedia. A full
  download is about 21 requests of 50 pages, ~1 minute.
- Row IDs are `<file>/<gameKey>`.

## Kinds (pokedexEntries)

| Kind          | Meaning                                            | Accepting does                                                               |
| ------------- | -------------------------------------------------- | ---------------------------------------------------------------------------- |
| `wording`     | Different words                                    | Writes Bulbapedia's text in our casing and apostrophe style                  |
| `punctuation` | Only spacing, hyphens, dashes, quotes (own table)  | Same as wording                                                              |
| `missing`     | Bulbapedia has a game we don't                     | Adds the entry, combining games with identical text (`dp`, `dpp`, `bw`, ...) |
| `extra`       | We have a game Bulbapedia lacks for the base form  | Removes the line                                                             |
| `form`        | Our text is another form's entry (note says which) | Replaces with Bulbapedia's first-listed form; usually reject                 |
| `split`       | A combined key's games differ on Bulbapedia        | Nothing; split the key by hand                                               |

## Applying: known side effects

Some accepted changes break other checks. Example: removing the Deoxys
`fr`/`lg`/`em` or Ursaluna `sc`/`vi` "extra" entries fails
`pokedex.test.js` ("pokemon in a game's dex have a pokedexEntry"),
because the test expects the base file to cover every dex game. If that
happens, restore those entries and tell the user; don't edit the test
without asking.

## Known quirks

- Bulbapedia sometimes lists a non-default form first (Zygarde 10%
  Forme, Maushold Family of Three). These show as `form` rows; ours
  are correct.
- Bulbapedia keeps in-game line-break artefacts (`small- bodied`,
  `high- speed`). Since Bulbapedia is the source, those are applied
  as written when accepted.
- Stadium, Stadium 2 and Pokopia entries are ignored (no game keys).
  A Bulbapedia game name the parser doesn't know is skipped; add it
  to `bulbapediaGames.js` and its key to `KEYS.md`/`GAME_KEYS.js`.
- Paradox names with hyphens in our data (`Roaring-Moon`) are looked
  up again with spaces.

## Adding a field

1. Ask the user which Bulbapedia section is the source and how
   mismatches should be described.
2. Create `fields/<field>/` with a parser, `find<Field>Differences`
   and `apply<Field>Difference`, following `fields/pokedexEntries/`.
   Each difference needs `id`, `file`, `pokemon`, `gameKey` (or another
   short label), `kind`, `ours`, `theirs`, `note` and `canApply`. Use
   kind `punctuation` for formatting-only text differences so they land
   in the second table.
3. Add a `<field>Field.js` definition (entriesDir, reportPath
   `differences.bulbapedia.md` next to that entity's `entries/`,
   locksPath, validateCommand, kindDescriptions, optional keyLabel) and
   register it in `fields/index.js`.
4. Tests, check, review with the user (see SKILL.md), then add the
   field to the table above.
