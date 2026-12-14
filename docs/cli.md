[Vega](../README.md) / [Documentation](README.md) / CLI reference

# CLI reference

[English product reference](en/reference.md) · [Česká reference](cs/reference.md)

Run `vgx --help` for command syntax or `vgx --version` to see which version your terminal uses.

## Commands

| Command | Usage |
| --- | --- |
| `do` | `vgx do "Request" [--fast] [--show-prompt] [--max-output-tokens <n>]` |
| `rewrite` | `vgx rewrite "Request"` |
| `check` | `vgx check --file draft.txt` |
| `suggest-technique` | `vgx suggest-technique "Task to design a prompt for"` |
| `coach` | `vgx coach "Initial request"` |
| `compare` | `vgx compare --file prompt-a.txt --against prompt-b.txt` |
| `install` | `vgx install --agent codex\|claude [--user] [--update]` |

The previous CLI names `run`, `improve`, `validate`, and `recommend` are aliases for `do`, `rewrite`, `check`, and `suggest-technique`, respectively.

## Inputs and options

- Pass the request as text, from a UTF-8 file with `--file <path>`, or on stdin. `coach` requires request text or a file and reads one reply per line from stdin.
- Use `--context <path>` for each additional UTF-8 reference file. For `compare`, supply candidate B with `--against <path>`. The request and referenced text share a 120,000-character limit.
- Use `--` before positional text that begins with a hyphen, for example `vgx rewrite -- "- turn notes into decisions"`.
- With `do --fast`, Vega answers in one model request using the executor model. Use it for clear, simple tasks with a model that supports Structured Outputs. Adding `--show-prompt` selects the two-step path and prints the revised prompt to stderr before the answer request. `--max-output-tokens <n>` sets the answer budget, which defaults to 4,096 tokens. The prompt design request has its own 4,096-token budget.
- Pass `--json` to any command for machine-readable output. During coaching, the questions still go to stderr.
- `install` defaults to the current folder. It puts skills in `.agents/skills` for Codex or `.claude/skills` for Claude Code. `--user` installs under the user's home directory. `--update` replaces only files recognized as managed by Vega.

## Output and exit codes

| Code | Meaning |
| --- | --- |
| `0` | A result was produced. A validation result can contain issues. |
| `1` | A usage, input, installation, or provider error. The error appears on stderr. |
| `2` | `do` or `rewrite` needs more input. Vega pauses before requesting the answer. |

With `--json`, AI commands return one result on stdout with `status: "ok"`, or `status: "needs-input"` and `questions`. `install --json` returns the installation `root` and list of `skills`. Exit code 1 uses a diagnostic on stderr.

| Command | Result fields in JSON |
| --- | --- |
| `do` | `prompt`, `technique`, `assumptions`, `questions`, and `answer` on success |
| `do --fast` | `status`, `answer`, and `questions`. The answer is empty when input is needed. |
| `rewrite` | `prompt`, `technique`, `assumptions`, `questions` |
| `check` | `checks` with `criterion`, `status`, `reason`, and `fix` in each entry |
| `suggest-technique` | `primary`, `secondary`, `reason`, `example` |
| `coach` | `question`, `prompt`, `summary`, `assumptions`. The final `question` is empty. |
| `compare` | `verdict` (`a`, `b`, or `tie`), `reason`, `differences`, `test` |

## Model configuration

The standalone CLI uses a Chat Completions endpoint. The model must support JSON object mode for prompt design and `max_completion_tokens` for output limits. `do --fast` uses [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=chat).

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Key used on the OpenAI API origin when `VGX_API_KEY` is absent |
| `VGX_API_KEY` | Overrides the key or authenticates to a custom endpoint |
| `VGX_BASE_URL` | API base URL before `/chat/completions`. Defaults to `https://api.openai.com/v1`. Use HTTPS, or HTTP on loopback. |
| `VGX_MODEL` | Main model. Defaults to `gpt-6-luna` on the OpenAI API and `gpt-5-mini` on custom endpoints. |
| `VGX_EXECUTOR_MODEL` | Optional answer model for `do` and `do --fast`. Defaults to `VGX_MODEL`. |
| `VGX_TIMEOUT_MS` | Timeout for each request in milliseconds, default `60000` |

The provider receives your prompt and any attached text. Model calls can incur provider charges. Vega asks OpenAI to disable completion storage and keeps coaching history in memory. Refer to your provider's data terms for its own handling. Vega supplies no shell, file, or browser tools to the model.

[Find help with an error](troubleshooting.md) · [See the workflows](user-guide.md)
