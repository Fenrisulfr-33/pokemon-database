import { loadBulbapediaPages } from "./bulbapediaPages.js";
import { BULBAPEDIA_FIELDS } from "./fields/index.js";

async function loadSourceData(records, options) {
    const { pages, notFound } = await loadBulbapediaPages(records, options);
    return { dataByFile: pages, notFound };
}

/** Bulbapedia species pages (wikitext), our #1 source for text. */
export const bulbapediaSource = Object.freeze({
    sourceName: "bulbapedia",
    sourceLabel: "Bulbapedia",
    fields: BULBAPEDIA_FIELDS,
    loadSourceData,
});
