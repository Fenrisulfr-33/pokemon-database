import { runSourceCheck } from "./core/sourceCheck.js";

const USAGE = "Usage: npm run data:check -- <source> <field> [--refresh]";

function printSummary(summary) {
    console.log(`Differences by kind: ${JSON.stringify(summary.countsByKind)}`);
    if (summary.notFound.length > 0) {
        console.log(`Not found: ${summary.notFound.join(", ")}`);
    }
    console.log(`Report: ${summary.reportPath}`);
}

/**
 * Usage: npm run data:check -- <source> <field> [--refresh]
 * Writes the field's differences.<source>.md; never edits entry files.
 */
async function main() {
    const [sourceName, fieldName, ...flags] = process.argv.slice(2);
    if (!sourceName || !fieldName) {
        throw new Error(USAGE);
    }
    const summary = await runSourceCheck(sourceName, fieldName, {
        refresh: flags.includes("--refresh"),
    });
    printSummary(summary);
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
