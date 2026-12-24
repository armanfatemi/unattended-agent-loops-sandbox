import assert from "node:assert/strict";
import { test } from "node:test";

import { describe, isStale, latestStable } from "../src/release.js";

const DAY = 24 * 60 * 60 * 1000;

test("latestStable returns the highest version", () => {
  assert.equal(latestStable(["1.2.0", "1.10.0", "1.9.3"]), "1.10.0");
});

test("latestStable skips prereleases", () => {
  assert.equal(latestStable(["1.4.0", "2.0.0-beta.1"]), "1.4.0");
});

test("isStale compares the age with the limit", () => {
  assert.equal(isStale(0, "7 days", 8 * DAY), true);
  assert.equal(isStale(0, "7 days", 6 * DAY), false);
});

test("describe names the package, the version and its state", () => {
  assert.match(describe("ms", "2.1.3", false), /^ms@2\.1\.3 .*fresh/);
});
