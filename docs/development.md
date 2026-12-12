[Vega](../README.md) / [Documentation](README.md) / Development

# Develop Vega

Use Node.js 22 or later. Run development commands from the repository root.

| Path | Responsibility |
| --- | --- |
| `bin/vgx.mjs` | CLI argument parsing, input handling, and output |
| `lib/prompting.mjs` | Prompt instructions, model response validation, and execution |
| `lib/provider.mjs` | Chat Completions requests and provider configuration |
| `lib/install.mjs` and `skills/` | Skill installation and the instructions used by each assistant host |
| `test/` and `scripts/package-smoke.mjs` | CLI integration and npm archive checks |
| `docs/` and `policies/` | User guidance and repository rules |

## Verify a change

```sh
npm ci --ignore-scripts
npm run check
```

`npm test` exercises the CLI with a local HTTP test endpoint. It covers the two requests in `run`, handling of missing information, review and comparison, coaching, provider failures, and safe skill installation. `npm run test:package` installs the generated archive into an isolated folder and checks the published command, both skill layouts, documentation links within the archive, and brand assets.

CI runs these checks on Linux with Node.js 22 and 24, and on macOS and Windows with Node.js 24. The checks use a local endpoint. Add a synthetic request and observed result when a change depends on live model behavior. Record the model or assistant, source revision, operating system, and any limits in the pull request. The [walkthrough record](tutorial/session.md) shows how to report an observed result and a corrected request.

## Inspect the package

```sh
npm pack --dry-run --ignore-scripts
npm run test:package
```

The npm archive includes the CLI, skills, brand assets, and reader documentation. Keep development tools and test data outside the shipped files unless a user guide uses them. The installed archive needs Node.js, and terminal AI commands need [provider configuration](cli.md#model-configuration).

## Publish to npm

### First release

1. Sign in with an npm account that can publish to `@codegress`. Run `npm login --registry https://registry.npmjs.org/` on the workstation.
2. On the exact release revision of `main`, run `npm ci --ignore-scripts`, `npm run check`, and `npm pack --dry-run --ignore-scripts`. Review the archive contents.
3. If the npm package name is new, create a minimal `package.json` in a temporary directory. Set the name to `@codegress/vega`, version to `0.0.0-stage`, and license to `MIT`. From that directory run `npm publish --tag stage --access public --ignore-scripts`. This creates the package entry needed for Trusted Publishing.
4. In the npm package settings, authorize a GitHub Actions trusted publisher. Use organization `codegress-com`, repository `vega`, and workflow filename `publish-npm.yml`. Leave the environment field empty and enable direct publishing.
5. On GitHub, run **Publish npm package** from `main` with **publish** checked. Complete the first successful workflow publish within two days so npm can validate the connection. [npm connection expiry](https://docs.npmjs.com/trusted-publishers/#trusted-publisher-configuration-expiry)
6. Verify that `npm view @codegress/vega dist-tags.latest` reports the stable release. Install it from the registry in a clean npm prefix and run `vgx --version` and `vgx --help`. If you created the `stage` tag, remove it with `npm dist-tag rm @codegress/vega stage`. Publish the corresponding GitHub release.

### Later releases

Update the changelog and run `npm version <version> --no-git-tag-version` in a release branch. After the pull request merges into `main`, open **Actions → Publish npm package → Run workflow** and select `main`. Leave **publish** unchecked to verify the release. Check **publish** to publish after verification with npm trusted publishing. Provenance is enabled for a public GitHub repository.

Confirm the registry version with `npm view @codegress/vega version`. Create the matching tag and publish the GitHub release with the changelog entry. [npm trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/)

[Contributing](../CONTRIBUTING.md) · [Engineering policy](../policies/engineering.md)
