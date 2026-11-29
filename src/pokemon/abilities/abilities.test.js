import validateEntries from "#genericFunctions/schemaValidation.mjs";
import { getAbilities } from "#helpers/getAbilities.js";
import {
    findDuplicates,
    findMissingIds,
    listJsonFileNames,
    toKey,
} from "#helpers/testHelpers.js";
import { ABILITIES_ENTRIES_DIR } from "#helpers/paths.js";
import { GAME_KEYS } from "../constants/GAME_KEYS.js";
import {
    buildPokemonWithAbility,
    readPokemonWithAbilities,
} from "./updatePokemonWithAbility.js";
import schema from "./schema.json" with { type: "json" };

const TEXT_BY_GAME_FIELDS = ["flavorText", "effectChanges"];

// The games give As One and Embody Aspect one id per form.
const SHARED_NAME_IDS = new Set([266, 267, 301, 302, 303, 304]);
// In-game ids Bulbapedia lists no ability for.
const UNUSED_IDS = [314, 317];

function listGameKeys(ability) {
    const gameKeys = [];
    for (const field of TEXT_BY_GAME_FIELDS) {
        for (const textByGame of Object.values(ability[field] ?? {})) {
            gameKeys.push(...Object.keys(textByGame));
        }
    }
    return gameKeys;
}

function listAbilityIds(pokemon) {
    const { normal, hidden } = pokemon.abilities;
    return hidden === null ? normal : [...normal, hidden];
}

const abilities = getAbilities();
const pokemonWithAbilities = readPokemonWithAbilities();

describe("abilities", () => {
    test("file names follow {_id}-{key}.json", () => {
        const fileNames = new Set(listJsonFileNames(ABILITIES_ENTRIES_DIR));
        const missing = [];
        for (const ability of abilities) {
            const expected = `${ability._id}-${ability.key}.json`;
            if (!fileNames.has(expected)) missing.push(expected);
        }
        expect(missing).toEqual([]);
    });

    test("every entry passes schema validation", () => {
        const failures = validateEntries(schema, abilities);
        expect(failures.map((failure) => failure.entry._id)).toEqual([]);
    });

    test("keys are the english name without special characters", () => {
        const mismatches = [];
        for (const ability of abilities) {
            const expected = toKey(ability.name.english);
            const isShared = SHARED_NAME_IDS.has(ability._id);
            if (!isShared && ability.key !== expected) {
                mismatches.push(`${ability._id}: ${ability.key} → ${expected}`);
            }
        }
        expect(mismatches).toEqual([]);
    });

    test("english names are unique outside shared-name abilities", () => {
        const names = abilities
            .filter((ability) => !SHARED_NAME_IDS.has(ability._id))
            .map((ability) => ability.name.english);
        expect(findDuplicates(names)).toEqual([]);
    });

    test("ids are unique", () => {
        const ids = abilities.map((ability) => ability._id);
        expect(findDuplicates(ids)).toEqual([]);
    });

    test("keys are unique", () => {
        const keys = abilities.map((ability) => ability.key);
        expect(findDuplicates(keys)).toEqual([]);
    });

    test("ids run from 1 to the highest id, skipping only unused ids", () => {
        const ids = abilities.map((ability) => ability._id);
        expect(findMissingIds(ids)).toEqual(UNUSED_IDS);
    });

    test("game keys in text fields are known games", () => {
        const knownGameKeys = new Set(Object.values(GAME_KEYS));
        const unknownGameKeys = new Set();
        for (const ability of abilities) {
            for (const gameKey of listGameKeys(ability)) {
                if (!knownGameKeys.has(gameKey)) unknownGameKeys.add(gameKey);
            }
        }
        expect([...unknownGameKeys]).toEqual([]);
    });

    test("every pokemon and form ability id has an ability entry", () => {
        const knownIds = new Set(abilities.map((ability) => ability._id));
        const unknownIds = [];
        for (const pokemon of pokemonWithAbilities) {
            for (const abilityId of listAbilityIds(pokemon)) {
                if (!knownIds.has(abilityId)) {
                    unknownIds.push(`${pokemon._id}: ${abilityId}`);
                }
            }
        }
        expect(unknownIds).toEqual([]);
    });

    test("hidden ability is not also a normal ability", () => {
        const overlaps = [];
        for (const pokemon of pokemonWithAbilities) {
            const { normal, hidden } = pokemon.abilities;
            if (normal.includes(hidden)) overlaps.push(pokemon._id);
        }
        expect(overlaps).toEqual([]);
    });

    test("pokemonWithAbility matches pokedex/entries and forms/", () => {
        const expectedLists = buildPokemonWithAbility(pokemonWithAbilities);
        const mismatches = [];
        for (const ability of abilities) {
            const expected = expectedLists.get(ability._id)
                ?? { normal: [], hidden: [] };
            const actual = ability.pokemonWithAbility;
            if (JSON.stringify(actual) !== JSON.stringify(expected)) {
                mismatches.push(ability._id);
            }
        }
        expect(mismatches).toEqual([]);
    });
});
