import ms from "ms";
import pc from "picocolors";
import semver from "semver";

/** The highest stable version in `versions`, or null if there is none. */
export function latestStable(versions) {
  const stable = versions.filter(
    (version) => semver.valid(version) && !semver.prerelease(version),
  );
  return stable.length > 0 ? stable.sort(semver.rcompare)[0] : null;
}

/** Whether a release is older than `maxAge`, for example "7 days". */
export function isStale(releasedAt, maxAge, now = Date.now()) {
  const limit = ms(maxAge);
  if (limit === undefined) {
    throw new TypeError(`Not a duration: ${maxAge}`);
  }
  return now - releasedAt > limit;
}

/** One line for a terminal. */
export function describe(name, version, stale) {
  return `${name}@${version} ${stale ? pc.yellow("stale") : pc.green("fresh")}`;
}
