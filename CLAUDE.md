## Project
pokemon_database_tool — builds and curates Pokemon data as JSON files,
validates it, and uploads it to MongoDB for my Pokemon website (the
website lives in a separate repo).

## Stack
- Node 24, ES modules (`"type": "module"`)
- MongoDB (`mongodb` driver); dev / test / prod picked by `MONGO_ENV`
- ajv (JSON Schema draft-07) for validation
- Jest for tests
- axios + cheerio for scraping

## Structure
- `src/pokemon/<entity>/entries/` — one JSON file per record (pokedex,
  abilities, moves, evolutions, learnsets, formTabs, ...). This is the
  data that gets uploaded.
- `src/pokemon/<entity>/upsert.js` — pushes that entity to MongoDB
- `src/pokemon/<entity>/validation.mjs` — schema check for that entity
- `src/pokemon/<entity>/schema.json` — JSON Schema for that entity
- `src/pokemon/helpers/` — shared upsert / path helpers
- `src/genericFunctions/` — non-Pokemon-specific helpers
  (`schemaValidation.mjs` exports `validateEntries`)
- `scripts/pokeApi/`, `scripts/webscraping/` — scripts that generate
  data (PokeAPI downloads live next to the scripts that fetch them)
- `docs/` — collection docs (`docs/collections/`) and
  `docs/known-issues.md`
- Import aliases: `#helpers/*`, `#pokedex/*`, `#evolutions/*`, etc.
  (see `imports` in `package.json`)

## Commands
- Test: 
	- `npm test`
- Validate: 
	- `npm run pokedex:validate` 
	- `npm run evolutions:validate`
    - `npm run moves:validate` 
	- `npm run learnsets:validate`
	- `npm run form-tabs:validate`
	- `npm run growth-rate:validate`
	- `npm run egg-group:validate`
- Lock a verified pokedex field (only when I ask):
	- `npm run pokedex:lock -- <field>`
- Rebuild growth-rate `pokemon` arrays:
	- `npm run growth-rate:update-pokemon`
- Check against an outside source (writes
  `<entity>/differences.<source>.md`, never edits data; see the
  `pokemon-data-sources` skill):
	- `npm run data:check -- bulbapedia pokedexEntries`
	- `npm run data:apply -- bulbapedia pokedexEntries` (rows marked
	  `accept`)
	- `bulbapedia:check` / `bulbapedia:apply` are shortcuts for the
	  `bulbapedia` source
- Upload: 
	- `npm run upsert:<abilities|moves|learnsets|pokemon|evolutions|growth-rate|egg-group|form-tabs|all>`

## Verification
After every change:
1. `npm test` — some suites already fail; see `docs/known-issues.md`.
   Don't add new failures.
2. The `*:validate` script for any entity whose data changed.
3. Update any documentation pertaining to the change.
4. If the change fixed a `known-issue` in `known-issues.md` remove the section pertaining to the `known-isses`.

## Conventions
- Treat `src/pokemon/evolutions/entries` as the source of truth for
  evolution chains; `national-dex.evolution` is derived from it.
- Bulk data fixes: change only the field being fixed, keep each file's
  existing formatting, and confirm the diff is just that field.
- Record data problems you find (but don't fix) in
  `docs/known-issues.md`.
- Use 4-space indentation and prefer named exports.
- Keep lines at 80 characters or fewer.
- Keep functions under 30 lines, each with a single responsibility.
- Use descriptive variable names, never single characters.
- Follow Clean Code (Robert C. Martin).

## Don't
- Don't run upsert scripts against test or prod. Only run them as
  `MONGO_ENV=dev npm run upsert:...`, since `.env` may point elsewhere.
- Don't read, edit, or import from the top-level `/pokemon` folder. It's
  the dead pre-migration structure; use `src/pokemon/` instead.
- Don't work on `src/palworld` or `src/temtem` unless asked; Pokemon is
  the only active data set.
- Don't ask me to run `node -e '...'` commands.
- Don't edit a field listed in `src/pokemon/pokedex/locks/locks.json`
  for an existing pokemon, and don't re-run `pokedex:lock`, unless I
  ask. Adding the field to a new pokemon is fine.
