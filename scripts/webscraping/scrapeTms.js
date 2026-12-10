import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";
import * as cheerio from "cheerio";
import loadMoves from "#genericFunctions/files/loadMoves.js";

const PAGE_SLUGS_BY_GAME = {
    bw: "black-white",
    swsh: "sword-shield",
    bdsp: "brilliant-diamond-shining-pearl",
    sv: "scarlet-violet",
    za: "legends-z-a",
};
const GAMES_WITH_CRAFTING = ["sv"];
const GAMES_WITH_TRS = ["swsh"];
const CRAFT_PREFIX = "(TM Machine: ";
const TMS_DIR = fileURLToPath(
    new URL("../../src/pokemon/moves/machines-records/tms/", import.meta.url)
);
const TRS_DIR = fileURLToPath(
    new URL("../../src/pokemon/moves/machines-records/trs/", import.meta.url)
);

function buildMoveIdsByKey() {
    const moveIdsByKey = new Map();
    for (const move of loadMoves()) {
        moveIdsByKey.set(move.key, move._id);
    }
    return moveIdsByKey;
}

function readMoveKey($, row) {
    const href = $(row).find(".cell-name a").attr("href");
    return path.basename(href);
}

function readSourceLines($, row) {
    return $(row)
        .find(".cell-long-text div")
        .map((_, lineDiv) => $(lineDiv).text().trim())
        .get()
        .filter((line) => line !== "");
}

function isCraftLine(line) {
    return line.startsWith(CRAFT_PREFIX);
}

function parseMaterials(materialsText) {
    const materials = [];
    let pendingQuantity = null;
    for (const token of materialsText.match(/\d+|[^\d,]+/g) ?? []) {
        const trimmedToken = token.trim();
        if (trimmedToken === "") continue;
        if (/^\d+$/.test(trimmedToken)) {
            pendingQuantity = Number(trimmedToken);
            continue;
        }
        materials.push({ item: trimmedToken, quantity: pendingQuantity });
        pendingQuantity = null;
    }
    return materials;
}

function parseCraft(craftLine) {
    if (craftLine === undefined) return null;
    const recipe = craftLine.slice(CRAFT_PREFIX.length, -1);
    const [, leaguePoints, materialsText] = recipe.match(/^([\d,]+) LP(.*)$/);
    return {
        lp: Number(leaguePoints.replaceAll(",", "")),
        materials: parseMaterials(materialsText),
    };
}

function findMoveId(moveKey, moveIdsByKey) {
    const moveId = moveIdsByKey.get(moveKey);
    if (moveId === undefined) {
        throw new Error(`No move entry with key "${moveKey}"`);
    }
    return moveId;
}

function parseTmRow($, row, moveIdsByKey, hasCrafting) {
    const sourceLines = readSourceLines($, row);
    const tm = {
        _id: Number($(row).find(".cell-num").first().text()),
        move: findMoveId(readMoveKey($, row), moveIdsByKey),
        location: sourceLines.filter((line) => !isCraftLine(line)),
    };
    if (hasCrafting) {
        tm.craft = parseCraft(sourceLines.find(isCraftLine));
    }
    return tm;
}

function parseTrRow($, row, moveIdsByKey) {
    return {
        _id: Number($(row).find(".cell-num").first().text()),
        record: findMoveId(readMoveKey($, row), moveIdsByKey),
        location: readSourceLines($, row),
    };
}

function writeRecords(outputFile, records) {
    fs.writeFileSync(outputFile, `${JSON.stringify(records, null, 4)}\n`);
    console.log(`Wrote ${records.length} entries to ${outputFile}`);
}

function scrapeTrs($, game, moveIdsByKey) {
    const trs = $(".data-table").eq(1).find("tbody tr")
        .map((_, row) => parseTrRow($, row, moveIdsByKey))
        .get();
    writeRecords(path.join(TRS_DIR, `${game}.json`), trs);
}

async function scrapeGameTms(game, moveIdsByKey) {
    const pageUrl = `https://pokemondb.net/${PAGE_SLUGS_BY_GAME[game]}/tms`;
    const response = await axios.get(pageUrl);
    const $ = cheerio.load(response.data);
    const hasCrafting = GAMES_WITH_CRAFTING.includes(game);
    const tms = $(".data-table").first().find("tbody tr")
        .map((_, row) => parseTmRow($, row, moveIdsByKey, hasCrafting))
        .get();
    writeRecords(path.join(TMS_DIR, `${game}.json`), tms);
    if (GAMES_WITH_TRS.includes(game)) {
        scrapeTrs($, game, moveIdsByKey);
    }
}

function readRequestedGames() {
    const requestedGames = process.argv.slice(2);
    if (requestedGames.length === 0) return Object.keys(PAGE_SLUGS_BY_GAME);
    const unknownGames = requestedGames
        .filter((game) => !(game in PAGE_SLUGS_BY_GAME));
    if (unknownGames.length > 0) {
        throw new Error(`Unknown games: ${unknownGames.join(", ")}`);
    }
    return requestedGames;
}

async function scrapeTms() {
    const games = readRequestedGames();
    const moveIdsByKey = buildMoveIdsByKey();
    for (const game of games) {
        await scrapeGameTms(game, moveIdsByKey);
    }
}

scrapeTms().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
