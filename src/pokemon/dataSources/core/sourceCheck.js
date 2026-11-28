import fs from "fs";
import path from "path";

import {
    readDecisionsFile,
    renderDifferencesReport,
} from "./differencesReport.js";
import {
    applyDifferencesToFile,
    groupByFile,
    loadRecords,
    refuseLockedField,
} from "./entryFiles.js";
import { findSourceField } from "./sources.js";

function findAllDifferences(field, records, dataByFile) {
    return records
        .filter(({ fileName }) => dataByFile.has(fileName))
        .flatMap(({ fileName, record }) =>
            field.findDifferences(record, fileName, dataByFile.get(fileName)));
}

async function compareWithSource(source, field, refresh) {
    const records = loadRecords(field.entriesDir);
    const { dataByFile, notFound } = await source.loadSourceData(records,
        { refresh });
    const differences = findAllDifferences(field, records, dataByFile);
    return { records, differences, notFound };
}

function writeReport(source, field, comparison) {
    const report = renderDifferencesReport({
        source,
        field,
        differences: comparison.differences,
        decisions: readDecisionsFile(field.reportPath),
        checkedCount: comparison.records.length,
        notFound: comparison.notFound,
        date: new Date().toISOString().slice(0, 10),
    });
    fs.writeFileSync(field.reportPath, report, "utf8");
}

function countByKind(differences) {
    const countsByKind = {};
    for (const { kind } of differences) {
        countsByKind[kind] = (countsByKind[kind] ?? 0) + 1;
    }
    return countsByKind;
}

/**
 * Compares a field with a source and writes the field's differences
 * report. Never edits entry files.
 * @param {string} sourceName - e.g. `bulbapedia`
 * @param {string} fieldName - e.g. `pokedexEntries`
 * @param {{refresh?: boolean}} options - refresh re-downloads source data
 * @returns {Promise<Object>} counts by kind, report path, records not found
 */
export async function runSourceCheck(sourceName, fieldName,
    { refresh = false } = {}) {
    const { source, field } = findSourceField(sourceName, fieldName);
    const comparison = await compareWithSource(source, field, refresh);
    writeReport(source, field, comparison);
    return {
        reportPath: field.reportPath,
        countsByKind: countByKind(comparison.differences),
        notFound: comparison.notFound,
    };
}

function applyEachFile(field, accepted) {
    const applied = [];
    const failed = [];
    for (const [fileName, fileDifferences] of groupByFile(accepted)) {
        const ids = fileDifferences.map((difference) => difference.id);
        try {
            applyDifferencesToFile(field,
                path.join(field.entriesDir, fileName), fileDifferences);
            applied.push(...ids);
        } catch (error) {
            failed.push(...ids.map((id) => `${id}: ${error.message}`));
        }
    }
    return { applied, failed };
}

/**
 * Applies the rows marked `accept` in the field's report, then re-runs
 * the check so the report only lists what is still different.
 * @param {string} sourceName
 * @param {string} fieldName
 * @returns {Promise<{applied: string[], failed: string[]}>} row ids
 */
export async function applyAcceptedDifferences(sourceName, fieldName) {
    const { source, field } = findSourceField(sourceName, fieldName);
    refuseLockedField(field);
    const decisions = readDecisionsFile(field.reportPath);
    const { differences } = await compareWithSource(source, field, false);
    const accepted = differences.filter((difference) =>
        decisions.get(difference.id) === "accept");
    const result = applyEachFile(field, accepted);
    await runSourceCheck(sourceName, fieldName);
    return result;
}
