![Vega wordmark beside a star](docs/images/vega-hero.webp)

> [!IMPORTANT]
> **Alpha release.** Vega is under active development and testing. Commands and behavior may change. Try it with non-production prompts and [report issues on GitHub](https://github.com/codegress-com/vega/issues).

# Vega

[![npm alfa version](https://img.shields.io/npm/v/%40codegress%2Fvega/alfa?label=npm%20%40alfa)](https://www.npmjs.com/package/@codegress/vega?activeTab=versions)
[![CI](https://github.com/codegress-com/vega/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/codegress-com/vega/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Turn a rough request into a clearer prompt and use it to get an answer. Refine the scope, add source material, or compare two prompts before reusing one.

**[English documentation](docs/en/README.md) · [Česká dokumentace](docs/cs/README.md)**

## Get started

Install Vega with `npm install --global @codegress/vega`. The `latest` tag follows each release, and `@alfa` selects the most recent alpha explicitly. Version `0.1.2-alfa` adds `vgx do --fast` for one model request and improves how `vgx do` and `vgx coach` ask for missing details. [See what changed](CHANGELOG.md#012-alfa).

1. [Connect Vega to your assistant](docs/en/install.md#install-with-npm) or [copy an installation prompt](docs/en/install.md#install-with-a-coding-assistant).
2. [Turn meeting notes into a task table](docs/en/tutorial.md).
3. [Find help with your own work](docs/en/how-to.md).

To see the prompt Vega uses before it answers, run `vgx do --show-prompt "Draft a short welcome for a new teammate."`.

[Reference](docs/en/reference.md) · [Report an issue](CONTRIBUTING.md) · [MIT license](LICENSE)
