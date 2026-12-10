# Known issues

Results of checking every reference between the `entries/` folders.

Whenever a known issue is fixed
1. Notify me the known issue is fixed.
2. If the issue is fixed remove that section.
3. Ask to commit
4. If committing only add the files that fixed the issue to the commit.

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

## Forms without a learnset

185 of the 253 full forms have no `learnsets` document. Every base
pokemon has one.

## `sv` TMs that differ from PokeAPI

Base `sv` learnsets got their missing TM172–229 (Indigo Disk) from
PokeAPI on 2026-11-28. Form learnsets haven't been checked yet. Left
alone because PokeAPI looks wrong or needs checking on Bulbapedia:

- PokeAPI gives the base forms some TMs that look like their Hisuian
  form's: Typhlosion (157) Night Shade, Confuse Ray, Calm Mind, Hex;
  Samurott (503) Dark Pulse, Snarl; Decidueye (724) Reversal, Scary
  Face, Taunt, Brick Break, Rock Tomb, Bulk Up, Close Combat, Aura
  Sphere, Focus Blast.
- PokeAPI also has Dartrix (723) Night Shade, Confuse Ray, Light Screen
  and Charmeleon (5) Focus Blast, which we don't.
- We have Walking Wake (1009) Dragon Tail and Annihilape (979) Close
  Combat and Tera Blast; PokeAPI doesn't.

## TM lists in `moves/machines-records/tms`

The files converted from `technical-machines/tms.js` have
`location: []` for every TM, and every HM in `hms/` has
`location: []`. pokemondb's HM pages only show which pokemon can
learn each HM, not where to find it. In `za.json`, 118 of 160 TMs have
`location: []` because pokemondb lists none for them.

## TM locations for Indigo Disk

`moves/machines-records/tms/sv.json` comes from pokemondb
(`scripts/webscraping/scrapeTms.js`). TM172–229 have
`location: []` and `craft: null` because pokemondb lists neither for
them. TM041's Gothita Eyelash has `quantity: null`; pokemondb gives no
number.

## Moves with no effect text

Moves 827–919 (generation 8 Legends Arceus and generation 9) have empty
`effect.full` and `effect.shortEffect`. PokeAPI has no English effect
text for them yet. The schema allows empty strings here.

## Move data from PokeAPI

These came from PokeAPI and were not fixed:

- `power: 0` instead of `null` on Hard Press (912), whose power
  varies. (The 16 status moves with `power: 0` were fixed 2026-11-16.)
- `effectChanges` for games from before the move existed. Most are an
  English `gs` change ("Hits Pokémon under the effects of Dig and
  Fly.") on Shadow Punch (325), Aerial Ace (332), Magical Leaf (345),
  Shock Wave (351), Aura Sphere (396), Magnet Bomb (443), Smart Strike
  (684) and False Surrender (793). The others are Steamroller (537,
  `gs`), Psychic Fangs (706, `bw`) and Freezing Glare (821, `dp`).
- `CONTACT.md` writes "Let's Snuggle Forever" with `'`; PokeAPI uses
  `’`. The tests treat them as the same.

## Moves with no `meta`

PokeAPI returns `meta: null` for 92 moves: 24 from generation 8 (mostly
Legends Arceus, such as `dire-claw` and `stone-axe`) and 68 from
generation 9 (such as `upper-hand` and `malignant-chain`).
`scripts/pokeApi/moves/getMoves.js` writes `meta: null` for them.

## Hyphen line breaks in flavor text

Older PokeAPI flavor text splits hyphenated words across lines
(`full-\nbody`). Turning line breaks into spaces leaves `full- body` in
the move and ability entries. It isn't removed automatically because
some line-ending hyphens may belong to the text.

## Pokedex entries that differ from Bulbapedia

Base pokemon `pokedexEntries` were checked against Bulbapedia on
2026-11-24 and fixed to match. Run `npm run data:check -- bulbapedia
pokedexEntries` to re-check; open differences are in
`src/pokemon/pokedex/differences.bulbapedia.md`. Still open:

- `386-deoxys` `fr`, `lg`, `em` are the Attack, Defense and Speed
  Forme entries, and `901-ursaluna` `sc`, `vi` are the Bloodmoon
  entries. Copies are now in the form files (`386.01`–`386.03`,
  `901.01`), but they stay in the base files because
  `pokedex.test.js` expects the base file to have an entry for every
  game whose dex lists the pokemon.

## Failing tests

4 of 21 test suites fail (`npm test`):

- `pokedex-numbers/pokedex-numbers.test.js` has no tests yet, so Jest
  fails the suite ("Your test suite must contain at least one test").

- `moves/moves.test.js`, 2 of 20 tests (see "Move data from PokeAPI"
  above):
  - damaging moves use null for variable power: Hard Press (912) has
    `power: 0`.
  - no game key before the move's generation: 11 moves have
    `effectChanges` for games from before they existed.

- `pokedex/dexes/dexes.test.js`: `ULTRA_SUN_ULTRA_MOON_MELEMELE` has
  149 entries instead of 150.

- `forms/forms.test.js`, 10 of 39 tests. They run the pokedex rules on
  every non-cosmetic form (visual forms merged with their base):
  - 1 to 3 abilities: the 9 megas listed under "No abilities" below.
  - pokedexEntries is not empty: 136 forms (65 megas, 44 alternate, 11
    totem, 7 pikachu, 5 rotom, 2 gigantamax, 2 primal). See "Empty
    `pokedexEntries`" below.
  - species, catchRate, baseFriendship and eggCycles are empty on
    Female Basculegion (902.01) and Therian Enamorus (905.01).
  - nameOrigin is empty on 11 forms: Ogerpon (1017.01–1017.03),
    Terapagos (1024.01, 1024.02), Urshifu (892.01, 892.03), Calyrex
    (898.01, 898.02), 902.01 and 905.01.
  - nameOrigin meanings are blank on 876.01 and 890.01.
  - learnset games without an entry or acquisition: 54 forms, mostly
    megas (48) whose `pokedexEntries` are empty.
  - form is in its evolution chain: 149 forms aren't in the chain their
    `evolution` points to (69 megas, 33 gigantamax, 21 alternate, 15
    pikachu, 9 totem, 2 regional). Some forms belong in chains and some
    may not; not decided yet.

## Abilities with no pokemon

Embody Aspect (301–304) has empty `pokemonWithAbility` lists. The
Terastallized Ogerpon forms that have it aren't in `forms/`.

The Embody Aspect entries were split from one PokeAPI entry. Only their
English `effect` and `ttm` flavor text name the mask and stat; the
French and Japanese flavor text is still the shared generic text.

## Form files (`src/pokemon/forms`)

Rebuilt from PokeAPI on 2026-11-12. Problems found:

- **No abilities** (`normal: []`, `hidden: null`): Mega Heatran (485.01),
  Mega Darkrai (491.01), Mega Zygarde (718.05), Mega Magearna (801.02,
  801.03), Mega Zeraora (807.01), Mega Tatsugiri (978.03–978.05).
  PokeAPI has no abilities for them yet.
- **Eternamax Eternatus** (890.01) has `weight: 0`; the games show none.
- **English names made up**: PokeAPI has none for the Koraidon builds
  (1007.01–1007.04) or Miraidon modes (1008.01–1008.04), so they're
  "Limited Build Koraidon", "Drive Mode Miraidon", etc.
- **No `baseExp`**: Mega Scovillain, Mega Glimmora, the 3 Tatsugiri Megas
  and Mega Baxcalibur.
- **Empty `pokedexEntries`**: 130 forms (64 Megas, 10 Totems, 2
  Gigantamax and 54 others such as the Rotom, Minior and Ogerpon
  forms). PokeAPI has no form-specific entries. Full list in
  `docs/pokedex-entries.md`. Bulbapedia has entries for 902.01,
  905.01, 1012.01, 1013.01 and 1017.01–1017.03.
- **Female forms** (Meowstic, Indeedee, Oinkologne, Female Mega
  Meowstic) are `0` / `100`; Female Basculegion is `null` / `null`
  because base 902 has no gender data.
- **Male Meowstic is female-only**: base Meowstic (`678-meowstic.json`,
  the male form) and Male Mega Meowstic (678.02) are `0` / `100`.
- **Base pokemon gaps that forms copied**: Ogerpon (1017) has
  `eggGroups: []`.

## Cosmetic and visual forms

Added 2026-11-12 (`forms/cosmetic/`, 227 files). Not fixed:

- **Entry keys left in base files**: Alcremie (869) has entries by cream
  (`Vanilla Cream Flavor`...), but its forms are cream + sweet pairs, so
  nothing matched. Wormadam's `Sandy Cloak` / `Trash Cloak` and
  Floette's `Eternal Flower` belong to full forms (413.01, 413.02,
  670.01) whose files have no entries yet.
- **No English form names in PokeAPI** for Mothim, Scatterbug and
  Spewpa, so their keys and tabs use PokeAPI's slug (`sandy-mothim`,
  tab `Sandy`).
- **Arceus's "???" form** isn't included; its type `unknown` isn't in
  the schema.
- **Super Size Pumpkaboo and Gourgeist** (710.03, 711.03) count as
  visual because their stats equal the base entries, but in the games the
  sizes have different stats, so 710/711 may hold the wrong numbers.
- **Minior Meteor colours** (774.01–774.06, Orange to Violet Meteor)
  are visual files for forms that don't exist: Minior has one Meteor
  Form (the base, 774) and seven Core colours (774.07–774.13). The
  colour files come from PokeAPI and aren't in the Minior form tab.