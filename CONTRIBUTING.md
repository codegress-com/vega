# Contributing to Megrez

Use Node.js 22 or later and npm. The CLI has no runtime dependencies.

```sh
npm ci
npm run check
```

`npm test` exercises the CLI against a local test endpoint. `npm run test:package` installs the generated tarball and checks the published entry point and skill installation. These checks require no API key. For model-specific changes, include a minimal prompt, expected behavior, and the provider/model used to check it. Use synthetic data in tests, examples, and issues.

The CLI workflow and response contracts live in `lib/prompting.mjs`. The host skill instructions live under `skills/`. If you change a workflow, review both versions and the user documentation.

## Releasing

1. Update the changelog and run `npm version <version> --no-git-tag-version` if changing the version. Run `npm run check` and merge the release commit into `main`.
2. Bootstrap the npm package once with a maintainer account that can publish to the `@codegress` scope. From the verified release commit, run `npm ci`, `npm run check`, then `npm publish --access public --ignore-scripts`. Complete npm's account verification prompts.
3. In the npm package settings, authorize the GitHub Actions trusted publisher with organization `codegress-com`, repository `megrez`, and workflow `publish-npm.yml`. Enable publishing. The workflow enables npm provenance for a public GitHub repository and disables it for a private one.
4. For subsequent versions, run **Publish npm package** from `main` with publishing enabled. Running it with the default input performs verification only.
5. Confirm the new version is visible with `npm view @codegress/megrez version`. Create the matching tag and GitHub release with the changelog entry.

[npm trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/)
