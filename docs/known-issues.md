# Known issues

Results of checking every reference between the `entries/` folders.

Whenever a known issue is fixed
1. Notify me the known issue is fixed.
2. If the issue is fixed remove that section.
3. Ask to commit
4. If committing only add the files that fixed the issue to the commit.

Each issue has a description, its **Impact**, a **Workaround** where
there is one, then a table of the items to fix. Mark a row done by
changing `[ ]` to `[x]`. Rows that cover many records give a count and
point to the full list.

## Links that hold

| Reference                                    | Checked | Broken |
| -------------------------------------------- | ------: | -----: |
| `national-dex` + `forms/` abilities → `abilities` | 2,790 | 0  |
| `abilities.pokemonWithAbility` ids → `national-dex` + `forms/` | 2,790 | 0 |
| `learnsets` moveId → `moves`                 | 649,566 | 0      |
| `learnsets._id` → `national-dex` + `forms/`  | 1,075   | 0      |

## Forms aren't uploaded yet

Form ids in `evolutions`, `form-tabs`, `learnsets` and
`abilities.pokemonWithAbility` are `forms/` ids. `forms/` has no upsert
yet, so in Mongo those ids have no pokemon document.

**Impact:** look-ups from those collections to a form id find nothing on
the website.

**Workaround:** none.

| Done | Item | Problem |
| :--: | ---- | ------- |
| [ ] | `src/pokemon/forms/` | No upsert script |

## Forms without a learnset

185 of the 253 full forms have no `learnsets` document. Every base
pokemon has one.

**Impact:** the website shows no moves for those forms.

**Workaround:** none.

| Done | Item | Problem |
| :--: | ---- | ------- |
| [ ] | 185 full forms | No `learnsets/entries` file |

## `sv` TMs that differ from PokeAPI

Base `sv` learnsets got their missing TM172–229 (Indigo Disk) from
PokeAPI on 2026-11-28. Form learnsets haven't been checked yet. The rows
below were left alone because PokeAPI looks wrong or needs checking on
Bulbapedia. Several base forms have TMs that look like their Hisuian
form's.

**Impact:** these `sv` learnsets may be missing TMs or have extra ones.

**Workaround:** none.

| Done | Pokemon | Moves | Problem |
| :--: | ------- | ----- | ------- |
| [ ] | Typhlosion (157) | Night Shade, Confuse Ray, Calm Mind, Hex | PokeAPI has them; they look like Hisuian Typhlosion's |
| [ ] | Samurott (503) | Dark Pulse, Snarl | PokeAPI has them; they look like Hisuian Samurott's |
| [ ] | Decidueye (724) | Reversal, Scary Face, Taunt, Brick Break, Rock Tomb, Bulk Up, Close Combat, Aura Sphere, Focus Blast | PokeAPI has them; they look like Hisuian Decidueye's |
| [ ] | Dartrix (723) | Night Shade, Confuse Ray, Light Screen | PokeAPI has them; we don't |
| [ ] | Charmeleon (5) | Focus Blast | PokeAPI has it; we don't |
| [ ] | Walking Wake (1009) | Dragon Tail | We have it; PokeAPI doesn't |
| [ ] | Annihilape (979) | Close Combat, Tera Blast | We have them; PokeAPI doesn't |
| [ ] | Form learnsets | TM172–229 | Not checked yet |

## TM lists in `moves/machines-records/tms`

Some TM and HM lists have no locations. pokemondb's HM pages only show
which pokemon can learn each HM, not where to find it.

**Impact:** the website can't say where to find these machines.

**Workaround:** none.

| Done | File | Problem |
| :--: | ---- | ------- |
| [ ] | TM files converted from `technical-machines/tms.js` | `location: []` for every TM |
| [ ] | Every file in `hms/` | `location: []` for every HM |
| [ ] | `tms/za.json` | 118 of 160 TMs have `location: []`; pokemondb lists none |

## TM locations for Indigo Disk

`moves/machines-records/tms/sv.json` comes from pokemondb
(`scripts/webscraping/scrapeTms.js`), which is missing some data.

**Impact:** the website can't show where to find or how to craft these
TMs.

**Workaround:** none.

| Done | Item | Problem |
| :--: | ---- | ------- |
| [ ] | TM172–229 | `location: []` and `craft: null`; pokemondb lists neither |
| [ ] | TM041 Gothita Eyelash | `quantity: null`; pokemondb gives no number |

## Moves with no effect text

PokeAPI has no English effect text for the newest moves yet. The schema
allows empty strings here.

**Impact:** the website shows no effect for these moves.

**Workaround:** none.

| Done | Moves | Problem |
| :--: | ----- | ------- |
| [ ] | 827–919 (Legends Arceus and generation 9) | Empty `effect.full` and `effect.shortEffect` |

## Move data from PokeAPI

These came from PokeAPI and were not fixed. The 16 status moves with
`power: 0` were fixed on 2026-11-16.

**Impact:** `moves.test.js` fails 2 tests (see
[Failing tests](#failing-tests)), and the website shows effect changes
for games the move wasn't in.

**Workaround:** none.

| Done | Move | Field | Problem |
| :--: | ---- | ----- | ------- |
| [ ] | Hard Press (912) | `power` | `0` instead of `null`; its power varies |
| [ ] | Shadow Punch (325) | `effectChanges` | English `gs` change ("Hits Pokémon under the effects of Dig and Fly.") from before the move existed |
| [ ] | Aerial Ace (332) | `effectChanges` | Same `gs` change |
| [ ] | Magical Leaf (345) | `effectChanges` | Same `gs` change |
| [ ] | Shock Wave (351) | `effectChanges` | Same `gs` change |
| [ ] | Aura Sphere (396) | `effectChanges` | Same `gs` change |
| [ ] | Magnet Bomb (443) | `effectChanges` | Same `gs` change |
| [ ] | Smart Strike (684) | `effectChanges` | Same `gs` change |
| [ ] | False Surrender (793) | `effectChanges` | Same `gs` change |
| [ ] | Steamroller (537) | `effectChanges` | `gs` change from before the move existed |
| [ ] | Psychic Fangs (706) | `effectChanges` | `bw` change from before the move existed |
| [ ] | Freezing Glare (821) | `effectChanges` | `dp` change from before the move existed |
| [ ] | Let's Snuggle Forever | `CONTACT.md` | Written with `'`; PokeAPI uses `’`. The tests treat them as the same |

## Moves with no `meta`

PokeAPI returns `meta: null` for 92 moves, and
`scripts/pokeApi/moves/getMoves.js` writes `meta: null` for them.

**Impact:** the website has no meta data (ailment, crit rate, drain,
etc.) for these moves.

**Workaround:** none.

| Done | Moves | Problem |
| :--: | ----- | ------- |
| [ ] | 24 generation 8 moves, mostly Legends Arceus (e.g. `dire-claw`, `stone-axe`) | `meta: null` |
| [ ] | 68 generation 9 moves (e.g. `upper-hand`, `malignant-chain`) | `meta: null` |

## Hyphen line breaks in flavor text

Older PokeAPI flavor text splits hyphenated words across lines
(`full-\nbody`). Turning line breaks into spaces leaves `full- body`.
It isn't fixed automatically because some line-ending hyphens may
belong to the text.

**Impact:** some flavor text shows a stray space after a hyphen.

**Workaround:** none.

| Done | Files | Problem |
| :--: | ----- | ------- |
| [ ] | `moves/entries` | `word- word` in flavor text |
| [ ] | `abilities/entries` | `word- word` in flavor text |

## Pokedex entries that differ from Bulbapedia

Base pokemon `pokedexEntries` were checked against Bulbapedia on
2026-11-24 and fixed to match. Run `npm run data:check -- bulbapedia
pokedexEntries` to re-check; open differences are in
`src/pokemon/pokedex/differences.bulbapedia.md`.

**Impact:** the base pokemon show a form's entry for these games.

**Workaround:** copies are in the form files (`386.01`–`386.03`,
`901.01`). They stay in the base files because `pokedex.test.js`
expects the base file to have an entry for every game whose dex lists
the pokemon.

| Done | File | Games | Problem |
| :--: | ---- | ----- | ------- |
| [ ] | `386-deoxys` | `fr`, `lg`, `em` | Attack, Defense and Speed Forme entries |
| [ ] | `901-ursaluna` | `sc`, `vi` | Bloodmoon entries |

## Failing tests

4 of 21 test suites fail (`npm test`).

**Impact:** a new failure is harder to spot among these.

**Workaround:** compare against this list before and after a change.

| Done | Suite | Test | Problem |
| :--: | ----- | ---- | ------- |
| [ ] | `pokedex-numbers/pokedex-numbers.test.js` | (whole suite) | No tests yet, so Jest fails the suite |
| [ ] | `moves/moves.test.js` | damaging moves use null for variable power | Hard Press (912); see [Move data from PokeAPI](#move-data-from-pokeapi) |
| [ ] | `moves/moves.test.js` | no game key before the move's generation | 11 moves; see [Move data from PokeAPI](#move-data-from-pokeapi) |
| [ ] | `pokedex/dexes/dexes.test.js` | | `ULTRA_SUN_ULTRA_MOON_MELEMELE` has 149 entries instead of 150 |
| [ ] | `forms/forms.test.js` | 1 to 3 abilities | The 9 megas under "No abilities" in [Form files](#form-files-srcpokemonforms) |
| [ ] | `forms/forms.test.js` | pokedexEntries is not empty | 136 forms (65 megas, 44 alternate, 11 totem, 7 pikachu, 5 rotom, 2 gigantamax, 2 primal); see [Form files](#form-files-srcpokemonforms) |
| [ ] | `forms/forms.test.js` | species, catchRate, baseFriendship, eggCycles | Empty on Female Basculegion (902.01) and Therian Enamorus (905.01) |
| [ ] | `forms/forms.test.js` | nameOrigin | Empty on 11 forms: 1017.01–1017.03, 1024.01, 1024.02, 892.01, 892.03, 898.01, 898.02, 902.01, 905.01 |
| [ ] | `forms/forms.test.js` | nameOrigin meanings | Blank on 876.01 and 890.01 |
| [ ] | `forms/forms.test.js` | learnset games without an entry or acquisition | 54 forms, mostly megas (48) with empty `pokedexEntries` |
| [ ] | `forms/forms.test.js` | form is in its evolution chain | 149 forms aren't in the chain `evolution` points to (69 megas, 33 gigantamax, 21 alternate, 15 pikachu, 9 totem, 2 regional). Some may not belong in chains; not decided yet |

## Abilities with no pokemon

Embody Aspect (301–304) was split from one PokeAPI entry. The
Terastallized Ogerpon forms that have it aren't in `forms/`.

**Impact:** the website lists no pokemon for these abilities, and the
French and Japanese text doesn't say which mask each one is for.

**Workaround:** none.

| Done | Abilities | Problem |
| :--: | --------- | ------- |
| [ ] | Embody Aspect (301–304) | Empty `pokemonWithAbility` lists |
| [ ] | Embody Aspect (301–304) | Only English `effect` and `ttm` flavor text name the mask and stat; French and Japanese flavor text is the shared generic text |

## Form files (`src/pokemon/forms`)

Rebuilt from PokeAPI on 2026-11-12. These problems were found then.

**Impact:** the website shows missing or wrong data for these forms.

**Workaround:** none.

| Done | Forms | Problem |
| :--: | ----- | ------- |
| [ ] | Mega Heatran (485.01), Mega Darkrai (491.01), Mega Zygarde (718.05), Mega Magearna (801.02, 801.03), Mega Zeraora (807.01), Mega Tatsugiri (978.03–978.05) | No abilities (`normal: []`, `hidden: null`); PokeAPI has none yet |
| [ ] | Eternamax Eternatus (890.01) | `weight: 0`; the games show none |
| [ ] | Koraidon builds (1007.01–1007.04), Miraidon modes (1008.01–1008.04) | English names made up ("Limited Build Koraidon", "Drive Mode Miraidon"); PokeAPI has none |
| [ ] | Mega Scovillain, Mega Glimmora, 3 Tatsugiri Megas, Mega Baxcalibur | No `baseExp` |
| [ ] | 130 forms (64 Megas, 10 Totems, 2 Gigantamax, 54 others such as Rotom, Minior, Ogerpon) | Empty `pokedexEntries`; full list in [pokedex-entries.md](pokedex-entries.md) |
| [ ] | 902.01, 905.01, 1012.01, 1013.01, 1017.01–1017.03 | Empty `pokedexEntries`, but Bulbapedia has entries |
| [ ] | Female Basculegion (902.01) | Gender `null` / `null`; base 902 has no gender data |
| [ ] | Base Meowstic (`678-meowstic.json`, male), Male Mega Meowstic (678.02) | Gender `0` / `100` (female-only) |
| [ ] | Ogerpon (1017) and its forms | `eggGroups: []` |

## Cosmetic and visual forms

Added 2026-11-12 (`forms/cosmetic/`, 227 files). Not fixed.

**Impact:** some form entries, names and stats are missing or may be
wrong.

**Workaround:** none.

| Done | Forms | Problem |
| :--: | ----- | ------- |
| [ ] | Alcremie (869) | Entries are keyed by cream (`Vanilla Cream Flavor`...), but forms are cream + sweet pairs, so nothing matched; keys left in the base file |
| [ ] | Wormadam (413.01, 413.02), Floette (670.01) | `Sandy Cloak`, `Trash Cloak`, `Eternal Flower` entry keys left in the base files; the form files have no entries yet |
| [ ] | Mothim, Scatterbug, Spewpa | No English form names in PokeAPI, so keys and tabs use its slug (`sandy-mothim`, tab `Sandy`) |
| [ ] | Arceus "???" form | Not included; type `unknown` isn't in the schema |
| [ ] | Super Size Pumpkaboo (710.03), Gourgeist (711.03) | Counted as visual because their stats equal the base, but the sizes have different stats in the games, so 710/711 may hold the wrong numbers |
| [ ] | Minior Meteor colours (774.01–774.06) | Visual files for forms that don't exist (Minior has one Meteor Form, 774, and seven Core colours, 774.07–774.13); not in the Minior form tab |
