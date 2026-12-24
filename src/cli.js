import { parseArgs } from "node:util";

import { describe, isStale } from "./release.js";

const DEFAULT_MAX_AGE = "30 days";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { "max-age": { type: "string", default: DEFAULT_MAX_AGE } },
});
const [name, version, releasedAt] = positionals;
if (!releasedAt) {
  console.error("usage: node src/cli.js [--max-age <duration>] <name> <version> <date>");
  process.exit(2);
}
console.log(
  describe(name, version, isStale(Date.parse(releasedAt), values["max-age"])),
);
