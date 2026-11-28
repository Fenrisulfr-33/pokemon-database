import { bulbapediaSource } from "../bulbapedia/bulbapediaSource.js";

/**
 * Every data source, by name. Each source provides: sourceName,
 * sourceLabel, fields (by field name) and
 * loadSourceData(records, {refresh}) → {dataByFile, notFound}.
 */
export const DATA_SOURCES = Object.freeze({
    [bulbapediaSource.sourceName]: bulbapediaSource,
});

function findSource(sourceName) {
    const source = DATA_SOURCES[sourceName];
    if (!source) {
        const supported = Object.keys(DATA_SOURCES).join(", ");
        throw new Error(
            `Unknown source "${sourceName}". Supported: ${supported}`);
    }
    return source;
}

/**
 * @param {string} sourceName - e.g. `bulbapedia`
 * @param {string} fieldName - e.g. `pokedexEntries`
 * @returns {{source: Object, field: Object}}
 */
export function findSourceField(sourceName, fieldName) {
    const source = findSource(sourceName);
    const field = source.fields[fieldName];
    if (!field) {
        const supported = Object.keys(source.fields).join(", ");
        throw new Error(`Unknown ${sourceName} field "${fieldName}".`
            + ` Supported: ${supported}`);
    }
    return { source, field };
}
