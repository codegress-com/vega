[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/reference.md)

# Vega reference

| Command | Result |
| --- | --- |
| `vgx run "Request"` | A refined prompt followed by an answer when the input is sufficient |
| `vgx improve "Request"` | A reusable prompt |
| `vgx validate --file draft.txt` | Findings and suggested fixes |
| `vgx recommend "Task"` | A prompting technique and example |
| `vgx coach "Request"` | A prompt prepared through questions |
| `vgx compare --file a.txt --against b.txt` | Differences and a proposed test |

Use `--context PATH` for supporting text and `--show-prompt` with `run` to see the rewritten prompt. For automation, `--json` produces structured output. Exit code `2` means `run` or `improve` needs more input. Run `vgx --help` for current options. The [full CLI reference](../cli.md) covers provider configuration, output, and exit codes.

## Terminal provider settings

| Setting | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI key when `VGX_API_KEY` is absent and the endpoint belongs to OpenAI |
| `VGX_API_KEY` | Key Vega should use for its configured endpoint |
| `VGX_BASE_URL` | Base URL for an OpenAI-compatible provider |
| `VGX_MODEL` | Model used for prompt design and, by default, for the answer |
| `VGX_EXECUTOR_MODEL` | Optional model for the answer in `run` |
