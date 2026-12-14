[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/reference.md)

# Vega reference

## Chat skills

In Codex, put `$` before the skill name. In Claude Code, put `/` before it. Other compatible assistants use their own skill picker or syntax.

| Skill | Purpose |
| --- | --- |
| `vgx-do` | Rewrite a request and answer it in the current chat. |
| `vgx-rewrite` | Return a reusable prompt. |
| `vgx-check` | Review one prompt for shortcomings and suggest fixes. |
| `vgx-suggest-technique` | Suggest a prompting technique and demonstrate it with an example. |
| `vgx-coach` | Build a prompt one question at a time. |
| `vgx-compare` | Compare two prompts for the same task and suggest a fair test. |

## Terminal commands

| Command | Result |
| --- | --- |
| `vgx do "Request"` | An answer based on the refined prompt. Add `--show-prompt` to see the prompt. |
| `vgx rewrite "Request"` | A reusable prompt |
| `vgx check --file draft.txt` | Findings and suggested fixes |
| `vgx suggest-technique "Task"` | A prompting technique and example |
| `vgx coach "Request"` | A prompt prepared through questions |
| `vgx compare --file a.txt --against b.txt` | Differences and a proposed test |
| `vgx install --agent HOST [--user] [--update]` | Install skills for `codex` or `claude`. |

For `vgx do`, specify the exact fields or columns when the result will be used in a table, JSON document, or import. The answer uses that format and includes verification notes only when requested.

The previous terminal names `run`, `improve`, `validate`, and `recommend` still work as aliases.

## Command options

| Command | Purpose |
| --- | --- |
| `--file PATH` | Read the request from a UTF-8 file. |
| `--context PATH` | Attach a UTF-8 reference file. Repeat for more files. |
| `--json` | Print structured output on stdout. In coach mode questions still go to stderr. |
| `--fast` | Answer a clear request in one model call using Structured Outputs. Only for `do`. |
| `--show-prompt` | Use the two-step `do` workflow and print the rewritten prompt on stderr before the model answers. This option takes precedence over `--fast`. |
| `--max-output-tokens N` | Set the answer budget for `do`. Defaults to 4096. |
| `--against PATH` | Supply the second prompt file for `compare`. |
| `--agent HOST` | Choose `codex` or `claude` for `install`. |
| `--user` | Install skills in the home directory instead of the current project. |
| `--update` | Allow installation to replace existing Vega-managed skill files. |
| `-h, --help` | Show help. The top-level `help` command works too. |
| `-v, --version` | Print the installed version. |

Provide the request as text, with `--file`, or on stdin. `coach` needs initial text or a file and reads subsequent answers from stdin. If a decision is open, say so and Coach can draft with a placeholder. Put `--` before positional text that begins with a hyphen. The combined input limit is 120,000 characters. Exit code `0` means a result was produced, `1` indicates an error, and `2` means Vega needs more input. Validation can report findings with code `0`.

## Terminal provider settings

| Setting | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI key when `VGX_API_KEY` is absent and the endpoint belongs to OpenAI |
| `VGX_API_KEY` | Key Vega should use for its configured endpoint |
| `VGX_BASE_URL` | Base URL before `/chat/completions`. Defaults to `https://api.openai.com/v1`. Use HTTPS, or HTTP on loopback. |
| `VGX_MODEL` | Prompt design model and default answer model. Defaults to `gpt-6-luna` on OpenAI and `gpt-5-mini` on custom endpoints. |
| `VGX_EXECUTOR_MODEL` | Optional model for the answer in `do` |
| `VGX_TIMEOUT_MS` | Request timeout in milliseconds. Defaults to 60000. |

## JSON output

AI commands include `status: "ok"` on success or `status: "needs-input"` with `questions`. The table lists the main result fields.

| Command | Fields |
| --- | --- |
| `do` | `prompt`, `technique`, `assumptions`, `questions`, `answer` |
| `do --fast` | `status`, `answer`, `questions` |
| `rewrite` | `prompt`, `technique`, `assumptions`, `questions` |
| `check` | `checks` (`criterion`, `status`, `reason`, `fix`) |
| `suggest-technique` | `primary`, `secondary`, `reason`, `example` |
| `coach` | `question`, `prompt`, `summary`, `assumptions` |
| `compare` | `verdict`, `reason`, `differences`, `test` |
| `install` | `root`, `skills` |

## Development checks

From a Vega checkout, `npm test` runs CLI tests, `npm run test:package` checks installation from a packed archive, and `npm run check` runs both. See the [JSON result fields](../cli.md#output-and-exit-codes).
