import fs from "fs";
import path from "path";

/**
 * Reads every `.json` record in an entries folder, in dex order.
 * @param {string} entriesDir
 * @returns {{fileName: string, filePath: string, record: Object}[]}
 */
export function loadRecords(entriesDir) {
    return fs.readdirSync(entriesDir)
        .filter((fileName) => fileName.endsWith(".json"))
        .sort((first, second) => parseFloat(first) - parseFloat(second))
        .map((fileName) => {
            const filePath = path.join(entriesDir, fileName);
            const record = JSON.parse(fs.readFileSync(filePath, "utf8"));
            return { fileName, filePath, record };
        });
}

/**
 * Applies a file's accepted differences to its text, checks the result
 * still parses as JSON, then writes it.
 * @param {Object} field - provides applyDifference(fileText, difference)
 * @param {string} filePath
 * @param {Object[]} fileDifferences
 */
export function applyDifferencesToFile(field, filePath, fileDifferences) {
    let fileText = fs.readFileSync(filePath, "utf8");
    for (const difference of fileDifferences) {
        fileText = field.applyDifference(fileText, difference);
    }
    JSON.parse(fileText);
    fs.writeFileSync(filePath, fileText, "utf8");
}

/**
 * Throws when the field is locked (see pokedex/locks/locks.json); a
 * field reaching into several record keys lists them in lockedKeys.
 * @param {Object} field - fieldName, locksPath and optional lockedKeys
 */
export function refuseLockedField(field) {
    if (!field.locksPath || !fs.existsSync(field.locksPath)) {
        return;
    }
    const locks = JSON.parse(fs.readFileSync(field.locksPath, "utf8"));
    const keys = field.lockedKeys ?? [field.fieldName];
    const lockedKey = keys.find((key) => Object.hasOwn(locks, key));
    if (lockedKey) {
        throw new Error(`${lockedKey} is locked in ${field.locksPath};`
            + " apply locked fields only when asked, by hand.");
    }
}

/**
 * @param {Object[]} differences - each with a `file`
 * @returns {Map<string, Object[]>} file name → its differences
 */
export function groupByFile(differences) {
    const differencesByFile = new Map();
    for (const difference of differences) {
        const fileDifferences = differencesByFile.get(difference.file) ?? [];
        differencesByFile.set(difference.file,
            [...fileDifferences, difference]);
    }
    return differencesByFile;
}
