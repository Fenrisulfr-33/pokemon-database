import fs from "fs";
import path from "path";

import readJsonDir from "#genericFunctions/files/readJsonDir.js";
import {
    ABILITIES_ENTRIES_DIR,
    EVOLUTIONS_ENTRIES_DIR,
    FORMS_DIR,
    LEARNSETS_ENTRIES_DIR,
} from "#helpers/paths.js";
import {
    findEvolutionsOutOfRange,
    findInvalidEvolutionValues,
    findMissingEvolutions,
    findPokemonMissingFromChain,
} from "#pokedex/evolutionChecks.mjs";
import { findLearnsetGamesWithoutAcquisition } from
    "#pokedex/entryCoverage.mjs";
import {
    findDuplicateTypes,
    findEvsOutOfRange,
    findInvalidEvKeys,
    findInvalidTypes,
    findMissingAbilities,
    findUnknownAbilities,
    findWrongAbilityCount,
    findWrongTypeCount,
} from "#pokedex/fieldChecks.mjs";
import {
    findBlankSpecies,
    findEmptyEggGroups,
    findEmptyEvs,
    findEmptyField,
    findGenderedNotSummingTo100,
    findGenderedWithNullRatio,
    findGenderlessWithRatio,
    findMisnamedFiles,
    findNameOriginBlankMeanings,
    findNullEggGroups,
    formatEntryId,
    listFormFolders,
} from "#helpers/testHelpers.js";
import { readNonCosmeticForms } from "./formEntries.mjs";

function readAllFormFiles() {
    return fs.readdirSync(FORMS_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .flatMap((folder) => readJsonDir(path.join(FORMS_DIR, folder.name)));
}

const formsWithGender = readAllFormFiles()
    .filter((form) => form.gender !== undefined);
const formEntries = readNonCosmeticForms();

describe("forms gender", () => {
    test("forms that aren't genderless have no null male or female", () => {
        expect(findGenderedWithNullRatio(formsWithGender)).toEqual([]);
    });

    test("male and female add up to 100 when not genderless", () => {
        expect(findGenderedNotSummingTo100(formsWithGender)).toEqual([]);
    });

    test("genderless forms have null male and female", () => {
        expect(findGenderlessWithRatio(formsWithGender)).toEqual([]);
    });
});

describe("forms evs", () => {
    test("every form has evs defined", () => {
        expect(findEmptyEvs(formEntries)).toEqual([]);
    });

    test("evs keys are valid stat names", () => {
        expect(findInvalidEvKeys(formEntries)).toEqual([]);
    });

    test("evs values are between 1 and 3", () => {
        expect(findEvsOutOfRange(formEntries)).toEqual([]);
    });
});

describe("forms type", () => {
    test("every form has one or two types", () => {
        expect(findWrongTypeCount(formEntries)).toEqual([]);
    });

    test("every type is a valid type name", () => {
        expect(findInvalidTypes(formEntries)).toEqual([]);
    });

    test("no form lists the same type twice", () => {
        expect(findDuplicateTypes(formEntries)).toEqual([]);
    });
});

describe("forms abilities", () => {
    test("every form has normal and hidden abilities defined", () => {
        expect(findMissingAbilities(formEntries)).toEqual([]);
    });

    test("every ability id exists in abilities entries", () => {
        const abilityEntries = readJsonDir(ABILITIES_ENTRIES_DIR);
        expect(
            findUnknownAbilities(formEntries, abilityEntries)
        ).toEqual([]);
    });

    test("every form has between 1 and 3 abilities", () => {
        expect(findWrongAbilityCount(formEntries)).toEqual([]);
    });
});

describe("forms required data", () => {
    test("eggGroups is not empty", () => {
        expect(findEmptyEggGroups(formEntries)).toEqual([]);
    });

    test("eggGroups contains no null", () => {
        expect(findNullEggGroups(formEntries)).toEqual([]);
    });

    test("species is not null or empty", () => {
        expect(findBlankSpecies(formEntries)).toEqual([]);
    });

    test.each([
        "nameOrigin", "pokedexEntries", "growthRate",
        "catchRate", "baseFriendship", "eggCycles",
    ])("%s is not empty", (field) => {
        expect(findEmptyField(formEntries, field)).toEqual([]);
    });

    test("nameOrigin words all have a meaning", () => {
        expect(findNameOriginBlankMeanings(formEntries)).toEqual([]);
    });
});

describe("forms entries by game", () => {
    test("forms with a learnset for a game have an entry or acquisition",
        () => {
            const learnsets = readJsonDir(LEARNSETS_ENTRIES_DIR);
            expect(
                findLearnsetGamesWithoutAcquisition(formEntries, learnsets)
            ).toEqual([]);
        });
});

describe("forms files", () => {
    const buildFileName = (form) =>
        `${formatEntryId(form._id)}-${form.key}.json`;
    const formFolders = listFormFolders()
        .map((folder) => [path.basename(folder), folder]);

    test.each(formFolders)("%s file names follow {_id}-{key}.json",
        (folderName, folder) => {
            expect(findMisnamedFiles(folder, buildFileName)).toEqual([]);
        });
});

describe("forms evolution", () => {
    const evolutionEntries = readJsonDir(EVOLUTIONS_ENTRIES_DIR);

    test("evolution is an integer or null", () => {
        expect(findInvalidEvolutionValues(formEntries)).toEqual([]);
    });

    test("evolution is within the range of evolution ids", () => {
        expect(
            findEvolutionsOutOfRange(formEntries, evolutionEntries)
        ).toEqual([]);
    });

    test("evolution points to an existing evolution chain", () => {
        expect(
            findMissingEvolutions(formEntries, evolutionEntries)
        ).toEqual([]);
    });

    test("form is in the evolution chain it points to", () => {
        expect(
            findPokemonMissingFromChain(formEntries, evolutionEntries)
        ).toEqual([]);
    });
});
