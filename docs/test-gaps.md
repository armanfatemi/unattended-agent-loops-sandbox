# Test gaps

Tests this repository is known to be missing. People write this list; the
`test-gaps` loop (https://github.com/armanfatemi/unattended-agent-loops/blob/main/docs/loops.md) takes one item per run, adds the test and
ticks the item in the same pull request.

The list is the standing intent the loop works from
(`.claude/rules/agent-autonomy.md`), so only a person adds, rewords or removes
an item. The loop only ticks one.

## Format

One line per item, under the `## Gaps` heading:

```markdown
- [ ] **short-id** `path/to/code`: the behaviour to test, as a condition and an expected result.
```

- **short-id** is unique in this file: lower-case letters, digits and hyphens.
  The loop puts it in the commit message and the pull request title.
- Name the file that holds the behaviour. A function name helps too.
- Say what must happen, not "improve coverage". The loop skips an item that
  does not say what to expect.
- One behaviour per item. Split a larger one.
- The order is the priority: the loop takes the first open item it can do.
- The loop cannot change protected paths (`PROTECTED_GLOBS` in
  the runtime's `scripts/lib/unattended-path-guard.sh`), so a gap there is a person's job.

Delete ticked items whenever you like.

## Gaps

- [ ] **latest-stable-skips-prereleases** `src/release.js`: when the highest version in the list is a prerelease (for example `2.0.0-beta.1` next to `1.4.0`), `latestStable` returns the highest version that is not a prerelease (`1.4.0`).
- [ ] **is-stale-rejects-bad-duration** `src/release.js`: when `maxAge` is a string that is not a duration (for example `"soon"`), `isStale` throws a `TypeError` whose message contains that string.
