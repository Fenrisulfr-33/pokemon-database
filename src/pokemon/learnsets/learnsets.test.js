import readJsonDir from "#genericFunctions/files/readJsonDir.js";
import validateEntries from "#genericFunctions/schemaValidation.mjs";
import { LEARNSETS_ENTRIES_DIR } from "#helpers/paths.js";
import {
    buildPokemonKeyById,
    findMisnamedFiles,
    formatEntryId,
} from "#helpers/testHelpers.js";
import schema from "./schema.json" with { type: "json" };

const pokemonKeyById = buildPokemonKeyById();
const learnsets = readJsonDir(LEARNSETS_ENTRIES_DIR);

function buildFileName(learnset) {
    const pokemonKey = pokemonKeyById.get(learnset._id);
    return `${formatEntryId(learnset._id)}-${pokemonKey}.json`;
}

describe("learnsets schema", () => {
    test("every entry passes schema validation", () => {
        const failures = validateEntries(schema, learnsets);
        expect(failures.map((failure) => failure.entry._id)).toEqual([]);
    });
});

describe("learnsets files", () => {
    test("file names follow {_id}-{pokemon key}.json", () => {
        expect(
            findMisnamedFiles(LEARNSETS_ENTRIES_DIR, buildFileName)
        ).toEqual([]);
    });
});
