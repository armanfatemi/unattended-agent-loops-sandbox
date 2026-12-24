# Usage

```bash
node src/cli.js [--max-age <duration>] <name> <version> <date>
```

Prints one line that says whether a release is fresh or stale, for example:

```bash
node src/cli.js ms 2.1.3 2020-12-08
```

`--max-age` is the age after which a release counts as stale. It defaults to
`14 days`.

Without a name, a version and a date, it prints its usage and exits with
status 2.
