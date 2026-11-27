import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

/** The roast is the entry: one line, kept in roast.txt so it can be edited without touching code. */
const line = readFileSync(join(here, "roast.txt"), "utf8").trim();

process.stdout.write(`${line}\n`);
