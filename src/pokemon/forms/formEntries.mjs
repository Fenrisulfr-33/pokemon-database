import path from "path";

import readJsonDir from "#genericFunctions/files/readJsonDir.js";
import { POKEDEX_ENTRIES_DIR } from "#helpers/paths.js";
import { listFormFolders } from "#helpers/testHelpers.js";

/** Looks-only forms; they copy their base and skip the pokedex rules. */
const COSMETIC_FOLDER = "cosmetic";

function listNonCosmeticFolders() {
    return listFormFolders()
        .filter((folder) => path.basename(folder) !== COSMETIC_FOLDER);
}

function buildBasePokemonById() {
    const basePokemon = readJsonDir(POKEDEX_ENTRIES_DIR);
    return new Map(basePokemon.map((pokemon) => [pokemon._id, pokemon]));
}

/** Visual forms only hold their differences, so fill in the base. */
function mergeWithBase(form, basePokemonById) {
    if (form.visual !== true) {
        return form;
    }
    const basePokemon = basePokemonById.get(Math.floor(form._id));
    return { ...basePokemon, ...form };
}

/** Every non-cosmetic form, as the complete document it uploads as. */
function readNonCosmeticForms() {
    const basePokemonById = buildBasePokemonById();
    return listNonCosmeticFolders()
        .flatMap(readJsonDir)
        .map((form) => mergeWithBase(form, basePokemonById));
}

export { readNonCosmeticForms };
