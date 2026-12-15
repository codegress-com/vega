# Changelog

## 0.1.3-alfa

- Enabled automated npm `latest` promotion through the release workflow's trusted publisher.

## 0.1.2-alfa

- Added `vgx do --fast` for a single structured request, with the two-step workflow selected by `--show-prompt`.
- Updated the OpenAI API default to `gpt-6-luna` after the retirement of `gpt-5-mini`.
- Coach moves past settled or deferred choices and drafts from the conversation if a model proposes a repeat question.
- The `do` command preserves requested output boundaries and avoids filling factual gaps with plausible details. It asks for essential missing sources or facts.

## 0.1.1-alfa

- Renamed `run` to `do`, `improve` to `rewrite`, `validate` to `check`, and `recommend` to `suggest-technique`. The previous CLI names remain aliases.
- Renamed the corresponding Codex and Claude Code skills. Rerun `vgx install --agent codex` or `vgx install --agent claude` to add them to your project.
- Use `vgx do --show-prompt` to see the rewritten prompt before Vega requests the answer.

## 0.1.0-alfa

- Added `vgx run` for two-stage prompt rewriting and execution.
- Added prompt rewriting, validation, technique recommendations, interactive coaching, and prompt comparison.
- Added an installer for six skills in Codex and Claude Code.
- Added npm packaging, platform CI, and a verified npm publication workflow.
