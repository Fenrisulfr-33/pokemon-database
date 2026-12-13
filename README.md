# Pokemon Data Tool

Builds and curates Pokemon data as JSON files, validates it, and uploads
it to MongoDB for the Pokemon website (a separate repo).

Each file in `src/pokemon/<entity>/entries/` is one MongoDB document.
See [docs/README.md](docs/README.md) for the collections, how they
connect, and the upload flow.

## Setup

1. Install Node 24 and [yarn](https://classic.yarnpkg.com/).
2. Run `yarn install`.
3. Copy `.env.example` to `.env` and fill in the Mongo URIs.
4. Set `MONGO_ENV` to `dev`, `test` or `prod`. It picks the URI and the
   database name (`pokemon-<MONGO_ENV>`).

## Commands

| Command                                  | What it does                          |
| ---------------------------------------- | ------------------------------------- |
| `npm test`                               | Run the Jest suites                   |
| `npm run <entity>:validate`              | Check an entity's entries against its schema |
| `npm run upsert:<entity>`                | Upload one collection                 |
| `npm run upsert:all`                     | Upload every collection but `form-tabs` |
| `npm run data:check -- <source> <field>` | Compare a field with an outside source |
| `npm run data:apply -- <source> <field>` | Apply the accepted differences        |

The full list is in `package.json`. Some test suites fail on purpose
until the data is fixed; see [known issues](docs/known-issues.md).

## Layout

| Folder                | Contents                                     |
| --------------------- | -------------------------------------------- |
| `src/pokemon/`        | Entries, schemas, validation and upload scripts |
| `src/genericFunctions/` | Helpers that aren't Pokemon-specific       |
| `scripts/`            | One-off scripts that generated data (PokeAPI, scrapers) |
| `docs/`               | Collection docs, sources and known issues    |

## To do

- [ ] Add an `isMega` key to megas so Mongo can list them by key.
- [ ] Build `abilities.pokemonWithAbility` for forms on request instead
      of storing it, so it doesn't need rebuilding.
- [ ] Store height and weight in inches and pounds, and convert both
      units on the website.
- [ ] Add more competitive sets (`src/pokemon/competitive/`).
