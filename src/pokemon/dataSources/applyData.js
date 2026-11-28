import { applyAcceptedDifferences } from "./core/sourceCheck.js";

const USAGE = "Usage: npm run data:apply -- <source> <field>";

function printResult({ applied, failed }) {
    console.log(`Applied ${applied.length} rows`);
    applied.forEach((id) => console.log(`  ${id}`));
    if (failed.length > 0) {
        console.log(`Failed ${failed.length} rows (left as accept):`);
        failed.forEach((message) => console.log(`  ${message}`));
        process.exitCode = 1;
    }
}

/**
 * Usage: npm run data:apply -- <source> <field>
 * Applies rows marked `accept` in the field's differences.<source>.md.
 */
async function main() {
    const [sourceName, fieldName] = process.argv.slice(2);
    if (!sourceName || !fieldName) {
        throw new Error(USAGE);
    }
    printResult(await applyAcceptedDifferences(sourceName, fieldName));
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
