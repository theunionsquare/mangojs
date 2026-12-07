# Contributing

## Development

```bash
pnpm install
pnpm --filter @theunionsquare/mangojs-core test          # build + tests
pnpm --filter @theunionsquare/mangojs-core typecheck
pnpm --filter @theunionsquare/mangojs-core check:esm     # no require/__dirname in src
pnpm --filter @theunionsquare/mangojs-core knip          # unused dependencies
pnpm --filter @theunionsquare/mangojs-core lint:package  # publint + attw
pnpm --filter @theunionsquare/mangojs-core smoke:packed  # install packed tarball in a clean ESM project
```

Supported Node.js: 22 and 24 (see the README). Commit messages use
[Conventional Commits](https://www.conventionalcommits.org/) by convention; it is not enforced by tooling.

## Releasing

> 0.5.0 is merged and versioned; to publish it, add the `NPM_TOKEN` secret and push the tag: `git tag -a v0.5.0 -m "Release v0.5.0" && git push origin v0.5.0`.

1. Update `CHANGELOG.md`: move entries into a `## [X.Y.Z] - YYYY-MM-DD` section. The GitHub Release notes are taken from this section.
2. Bump `version` in `packages/core/package.json` and merge to `main` with green CI.
3. Push the tag `vX.Y.Z` (it must equal the package version). `publish.yml` runs tests and the smoke test, publishes to npm with provenance under the **`next`** dist-tag and creates the GitHub Release.
4. Verify `npm i @theunionsquare/mangojs-core@next` in a scratch project.
5. Run the **Promote** workflow with the version. It refuses unless CI is green for the tag's commit, then moves `latest`.

`pnpm release <version>` bumps the version, snapshots the docs, commits and tags; it does **not** publish to npm (CI does, on the tag). Add `--mirror` to also publish the GitHub Packages mirror from your machine.

Requires the `NPM_TOKEN` repository secret. GitHub Packages is a secondary mirror published only by
`scripts/release.js`. A bad release is fixed forward with a new patch version and
`npm deprecate` on the broken one.
