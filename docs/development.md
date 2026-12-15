[Vega](../README.md) / [Documentation](README.md) / Development

# Develop Vega

Maintainer reference for `@vhrcgcom`. Use the [feedback guide](../CONTRIBUTING.md) to report an issue or suggest a change.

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

`npm test` exercises the CLI with a local HTTP test endpoint. It covers the two-step `do` path, the single structured request in `do --fast`, handling of missing information, review and comparison, coaching, provider failures, and safe skill installation. `npm run test:package` installs the generated archive into an isolated folder and checks the published command, both skill layouts, documentation links within the archive, and brand assets.

CI runs these checks on Linux with Node.js 22 and 24, and on macOS and Windows with Node.js 24. The checks use a local endpoint. Add a synthetic request and observed result when a change depends on live model behavior. Record the model or assistant, source revision, operating system, and any limits in the pull request. The [walkthrough record](tutorial/session.md) shows how to report an observed result and a corrected request.

## Inspect the package

```sh
npm pack --dry-run --ignore-scripts
npm run test:package
```

The npm archive includes the CLI, skills, brand assets, and reader documentation. Keep development tools and test data outside the shipped files unless a user guide uses them. The installed archive needs Node.js, and terminal AI commands need [provider configuration](cli.md#model-configuration).

## Publish to npm

Every completed release updates `latest`, the version installed by `npm install --global @codegress/vega`. Alpha versions end in `-alfa` or `-alfa.<n>` and are first published with `alfa` before being promoted to `latest`. A stable version is published with `latest`. Set `publishConfig.tag` to the initial publish tag alongside the package version and lockfile. CI checks the pairing before publication.

### First release

1. Sign in with an npm account that can publish to `@codegress`. Run `npm login --registry https://registry.npmjs.org/` on the workstation.
2. On the exact release revision of `main`, run `npm ci --ignore-scripts`, `npm run check`, and `npm pack --dry-run --ignore-scripts`. Review the archive contents.
3. If the npm package name is new, use npm 11.15 or later to stage a bootstrap candidate. Create a minimal `package.json` in a temporary directory with name `@codegress/vega`, version `0.0.1-bootstrap.0`, and license `MIT`. Run `npm stage publish <directory> --tag stage --access public --ignore-scripts`. npm creates the public `0.0.0-stage` placeholder needed for Trusted Publishing. Leave the bootstrap candidate staged so the first release can be published by GitHub Actions. [npm staged publishing](https://docs.npmjs.com/staged-publishing/)
4. In the npm package settings, authorize a GitHub Actions trusted publisher. Use organization `codegress-com`, repository `vega`, and workflow filename `release-npm.yml`. Leave the environment field empty. Enable direct publishing and **Allow npm dist-tag** for this trusted publisher.
5. On GitHub, run **Publish npm package** from `main` with **publish** checked. Complete the first successful workflow publish within two days so npm can validate the connection. [npm connection expiry](https://docs.npmjs.com/trusted-publishers/#trusted-publisher-configuration-expiry)
6. Verify that `npm view @codegress/vega dist-tags` reports the alpha version for both `alfa` and `latest`. Install `@codegress/vega` from the registry in a clean npm prefix and run `vgx --version` and `vgx --help`. If you created a bootstrap candidate, find it with `npm stage list @codegress/vega` and reject that staged candidate with `npm stage reject <stage-id>`. Publish the corresponding GitHub release.

### Later releases

Update the changelog and run `npm version <version> --no-git-tag-version` in a release branch. After the pull request merges into `main`, open **Actions → Publish npm package → Run workflow** and select `main`. Leave both inputs unchecked to verify the release. Check **publish** to publish and update `latest` after verification with npm Trusted Publishing. If the version on `main` is already published and only the promotion needs to be retried, check **sync_latest** and leave **publish** unchecked. Provenance is enabled for a public GitHub repository.

Confirm that `npm view @codegress/vega dist-tags` shows the released version under `latest`. After an alpha release, `alfa` should point to the same version. Create the matching tag and publish the GitHub release with the changelog entry. [npm trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/)

[Feedback](../CONTRIBUTING.md) · [Engineering policy](../policies/engineering.md)


## Maintain product documentation

Start with the reader's goal. Use the tutorial for a guided first result, how-to guides for tasks, reference for facts people look up, and explanation for concepts and trade-offs. Keep a direct route from the repository README to each language.

Use matching filenames in `docs/en/` and `docs/cs/`, with a direct language link on each page. Update both pages in the same pull request when behavior changes. Verify command examples against the checkout, identify the terminal or assistant where each command runs, and state what the reader should see. Use relative links for repository pages and descriptive alt text for screenshots. Keep transcripts and detailed examples linked from the relevant page.

See [Diátaxis](https://diataxis.fr/), [GitHub Docs writing practices](https://docs.github.com/en/contributing/writing-for-github-docs/best-practices-for-github-docs), and [GitHub Markdown syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
