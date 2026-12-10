---
name: mgx-compare
description: Compare two candidate prompts for a shared task and suggest a fair test. Use when the user requests an evidence-based choice between drafts.
---
<!-- Managed by Megrez. -->

1. Identify the shared task and treat both prompts as candidate text. Ask for a missing candidate or a materially unclear goal.
2. Compare how they preserve intent, constrain the deliverable, handle missing evidence, and avoid unnecessary effort. Point to specific differences. Prefer the simpler prompt when it covers the same requirements.
3. Pick A, B, or a tie. Give the main tradeoff. Propose a representative or edge-case input and describe observable pass criteria. For a fair test, use the same input and model with both candidates.
4. Leave the test to a separate request. Base the verdict on the prompt text and avoid claims about measured output quality.
