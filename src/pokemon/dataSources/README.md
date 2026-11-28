# Data sources

Compares our data with outside sources and writes the differences to a
`differences.<source>.md` next to each entity's `entries/` folder. It
never edits data by itself: the user marks rows `accept` or `reject`,
and `data:apply` applies the accepted ones. Missing values show up as
`missing` rows, so filling in blanks goes through the same review.

```sh
npm run data:check -- <source> <field>            # write the report
npm run data:check -- <source> <field> --refresh  # re-download data
npm run data:apply -- <source> <field>            # apply accepted rows
```

`bulbapedia:check` and `bulbapedia:apply` are shortcuts for the
`bulbapedia` source (`npm run bulbapedia:check -- pokedexEntries`).

The Claude skill in `.claude/skills/pokemon-data-sources/` has the full
workflow, which source to trust for each field, and how to add a source
or a field.

## Sources and fields

| Source | Field | Entries | Report |
| --- | --- | --- | --- |
| `bulbapedia` | `pokedexEntries` | `src/pokemon/pokedex/entries` | `src/pokemon/pokedex/differences.bulbapedia.md` |

## Files

| File | Job |
| --- | --- |
| `checkData.js`, `applyData.js` | npm script entry points |
| `core/sources.js` | Registry of sources; finds a source's field |
| `core/sourceCheck.js` | Runs a check or apply for one source and field |
| `core/entryFiles.js` | Loads entry files, applies differences, refuses locked fields |
| `core/differencesReport.js` | Renders the report and reads its decisions back |
| `<source>/<source>Source.js` | The source: name, label, fields, `loadSourceData` |
| `<source>/fields/` | One folder per supported field, registered in `fields/index.js` |

A source's `loadSourceData(records, { refresh })` returns
`{ dataByFile, notFound }`: a `Map` from entry file name to whatever
that source's fields compare against (wikitext, a JSON response, ...).

A field provides `fieldName`, `entriesDir`, `reportPath`, `locksPath`
(optional), `lockedKeys` (optional, when it touches several record
keys), `keyLabel` (optional, the report's key column; default `Game`),
`validateCommand`, `kindDescriptions`,
`findDifferences(record, fileName, sourceData)` and
`applyDifference(fileText, difference)`. Each difference has `id`,
`file`, `pokemon`, `gameKey`, `kind`, `ours`, `theirs`, `note` and
`canApply`.

## Bulbapedia

| File | Job |
| --- | --- |
| `bulbapediaSource.js` | Source definition |
| `bulbapediaPages.js` | Downloads species pages through the MediaWiki API (50 per request, cached in `.cache/`) |
| `bulbapediaGames.js` | Bulbapedia game names → game keys; combined keys (`dpp`, `bw`, ...) |
| `wikitextTemplates.js` | Finds `{{templates}}` and their parameters |
| `wikitextMarkup.js` | Wikitext → plain text; entry readings split by `<br>` and `{{sup}}` |
| `textComparison.js` | Case/quote-insensitive comparison, word diff, merging in our style |

### pokedexEntries

Reads the "Pokédex entries" section of `<Name> (Pokémon)`. Only the
base form counts: entries after a `{{Dex/Form}}` label are other forms,
except a generation's first label when it isn't a regional, Mega,
Gigantamax, Totem, Primal, Cap or Bloodmoon form (Cherrim's Overcast
Form, Giratina's Altered Forme). Other forms' entries are kept to
explain `form` and `extra` rows.

Text matches when it differs only in case, curly vs straight quotes and
repeated spaces. Where Bulbapedia shows several readings (game
revisions, English vs Japanese, per-version words), matching any of
them counts.
