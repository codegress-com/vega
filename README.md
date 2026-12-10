<h1><img src="assets/logo_main_dark_full.svg" alt="Vega" width="420"></h1>

Vega turns an everyday request into a focused prompt and uses it to produce an answer. Use `vgx` from the terminal or install the skills in Claude Code and Codex.

[Český rychlý start](docs/quickstart-cs.md) · [Prompting guide](docs/prompting.md) · [Contributing](CONTRIBUTING.md)

## Install

Requires Node.js 22 or later.

```sh
npm install --global @codegress/vega
vgx --help
```

For a source checkout, use `node bin/vgx.mjs` instead of `vgx`.

## Run a request from the terminal

Set `OPENAI_API_KEY` in your shell, then run:

```sh
vgx run "Draft a short meeting recap in Czech with decisions and next steps" --context notes.txt
vgx run --show-prompt --file request.txt
cat request.txt | vgx improve
```

`run` makes two model requests. First it creates a prompt. Then it sends that prompt, your original request, and the same reference texts to the model for an answer. When essential inputs are missing, it asks for them before making the second request. Use `--show-prompt` to see the rewritten prompt on stderr, or `--json` to get the prompt and answer together.

| Command | Result |
| --- | --- |
| `vgx run` | Answer produced from the improved prompt |
| `vgx improve` | Standalone prompt you can review or reuse |
| `vgx validate` | Findings and concrete fixes across seven quality criteria |
| `vgx recommend` | Technique, task-specific rationale, and an example |
| `vgx coach` | Prompt built through up to five questions |
| `vgx compare` | Comparison of two drafts and a suggested test |
| `vgx install` | Six skills installed into the selected host |

```sh
vgx validate --file draft.txt
vgx recommend "Classify feedback by topic and handle ambiguous cases"
vgx coach "Help me build a prompt for our monthly report"
vgx compare --file prompt-a.txt --against prompt-b.txt
```

Most commands accept argument text, stdin, or a UTF-8 request file. Supply any number of extra UTF-8 reference files with `--context`. The request and text files share a 120,000-character limit. `coach` takes its initial task from arguments or `--file` and reads one reply per line from stdin.

For automation, `--json` writes one result to stdout. Exit code `0` means a result was produced. Exit code `2` means `run` or `improve` needs more input, with `status: "needs-input"` and a list of questions in JSON mode. Exit code `1` indicates an error reported on stderr. A completed review can contain issues and still exit successfully.

## Run inside an AI assistant

From the target project directory:

```sh
vgx install --agent claude
vgx install --agent codex
```

In Claude Code, type `/vgx-run Draft a short recap from these notes`. In Codex, mention `$vgx-run` and give the request. The other skills have the same names as their CLI commands, with the `vgx-` prefix. The skills use the host's current conversation and model, so they require no separate API key. They work within a chat response. The separate API calls and JSON interface belong to the standalone CLI.

Use `--user` to install for all your projects. The installer uses `.claude/skills` or `.agents/skills` under the target directory or your home directory. Rerunning the same install is safe. Use `--update` after a package upgrade to replace existing Vega skill files. To preserve a locally edited version, move it to a different directory first.

## Model configuration

The standalone CLI uses a Chat Completions endpoint with support for JSON mode and `max_completion_tokens`. Its default model is `gpt-5-mini`.

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | API key for the OpenAI endpoint |
| `VGX_API_KEY` | Overrides the default key or authenticates to a custom endpoint |
| `VGX_BASE_URL` | Base API URL before `/chat/completions`. Use HTTPS, or HTTP on loopback for local providers |
| `VGX_MODEL` | Model used for prompts, review, coaching, and by default for answers |
| `VGX_EXECUTOR_MODEL` | Optional separate model for the second call in `run` |
| `VGX_TIMEOUT_MS` | Per-request timeout in milliseconds, default `60000` |

`run --max-output-tokens <n>` sets the answer token budget. The default is 4096. Model requests can incur provider charges. The selected provider receives your prompt and any attached text. Vega keeps coaching history in memory, sends no telemetry of its own, and asks OpenAI not to store completions. Your provider's own data handling terms still apply. The standalone CLI returns text and has no model-accessible shell, file, or web tools.

## Logos

[Full logo (SVG)](assets/logo_main_dark_full.svg) · [Square icon (PNG)](assets/logo_main_dark_short.png)

## License

[MIT](LICENSE)
