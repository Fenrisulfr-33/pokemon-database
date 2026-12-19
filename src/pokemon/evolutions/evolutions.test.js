import readJsonDir from "#genericFunctions/files/readJsonDir.js";
import validateEntries from "#genericFunctions/schemaValidation.mjs";
import { listChainPokemonIds } from "#evolutions/chainPokemonIds.mjs";
import { EVOLUTIONS_ENTRIES_DIR } from "#helpers/paths.js";
import {
    buildPokemonKeyById,
    findMisnamedFiles,
} from "#helpers/testHelpers.js";
import schema from "./schema.json" with { type: "json" };

const ID_DIGITS = 3;
const pokemonKeyById = buildPokemonKeyById();
const evolutions = readJsonDir(EVOLUTIONS_ENTRIES_DIR);

/** Named after the first pokemon in the chain, e.g. 001-bulbasaur.json. */
function buildFileName(chain) {
    const [firstPokemonId] = listChainPokemonIds(chain.evolution);
    const paddedId = String(chain._id).padStart(ID_DIGITS, "0");
    return `${paddedId}-${pokemonKeyById.get(firstPokemonId)}.json`;
}

describe("evolutions schema", () => {
    test("every entry passes schema validation", () => {
        const failures = validateEntries(schema, evolutions);
        expect(failures.map((failure) => failure.entry._id)).toEqual([]);
    });
});

describe("evolutions files", () => {
    test("file names follow {padded _id}-{first pokemon key}.json", () => {
        expect(
            findMisnamedFiles(EVOLUTIONS_ENTRIES_DIR, buildFileName)
        ).toEqual([]);
    });
});
