[Vega](../README.md) / [Documentation](README.md) / Troubleshooting

# Troubleshoot Vega

## Installation and skill discovery

| Symptom | What to check |
| --- | --- |
| npm reports `E404` for `@codegress/vega@alfa` | Check whether a version is published. If you have repository access, use the [source instructions](install.md#from-a-source-checkout). |
| The terminal cannot find `vgx` | Open a fresh terminal and try `vgx --version`. If you installed from a checkout, check that you ran `npm install --global .` there. You can also run `node bin/vgx.mjs --version` from the checkout. |
| The assistant cannot find `vgx-do` | Run `vgx --version` and upgrade to `0.1.1-alfa` or later. Install skills from the same folder the assistant opened, or use `--user`. Start a fresh session. Use `$vgx-do` in Codex and `/vgx-do` in Claude Code. |
| The installer reports an existing file | Rerun with `--update` if Vega manages the file and you want to replace it. Move a conflicting custom or edited copy somewhere else to preserve it. |

## Model and credentials

| Symptom | What to check |
| --- | --- |
| Vega asks for an API key | Set `OPENAI_API_KEY` in the terminal session running Vega, or set `VGX_API_KEY` for your custom endpoint. The chat skills use the assistant's login. |
| HTTP 401 or 403 | Check the selected key, provider, and access to both configured models. |
| HTTP 429 | Check the provider's quota and rate limits for the selected account. |
| HTTP 400 or 422 with `do --fast` | Verify that your configured answer model and endpoint support Structured Outputs, or use `vgx do`. |
| The request times out | Check that the endpoint is reachable. For a slower model, set a higher `VGX_TIMEOUT_MS`. |
| The provider returns invalid JSON, an invalid design result, or no complete text | Check whether the endpoint and selected model support Chat Completions JSON object mode. Try a simpler request or a different `VGX_MODEL`. |
| The answer was cut off | Reduce the requested output or raise `vgx do --max-output-tokens`. If Vega reports the design response was cut off, narrow the request or select another design model. |

See [model configuration](cli.md#model-configuration) for defaults and accepted settings.

## Results and input

- If `do` or `rewrite` exits with code 2, read its questions. Add the missing decision to your request or provide the missing source using `--context`, then rerun.
- If a plain-text file is missing, check the path from the terminal's current folder. Quote paths containing spaces. Extract text separately if your source is a PDF or image.
- If the output invents a date or name, specify what to write when the source omits it. Look at the improved prompt with `--show-prompt` and check the result against the reference.
- If `coach` stops before it gets an answer, run it again and keep stdin open. Enter one reply per question, or supply replies one per line through stdin.
- If a comparison picks a draft and it performs poorly, test both with identical inputs and model settings. Base your decision on the results and the edge cases you care about.

[Report a problem](../CONTRIBUTING.md) · [Review the walkthrough](tutorial/README.md)
