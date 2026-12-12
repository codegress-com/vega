---
name: vgx-suggest-technique
description: Recommend a prompting technique for a concrete task and demonstrate it with a short example. Use when the user asks which approach fits.
---
<!-- Managed by Vega. -->

Choose the smallest technique that addresses the task's main difficulty.

- Use a direct instruction for a clear, one-step task.
- Specify a structure or schema for a fixed deliverable. Use a good example for exact style or a few diverse examples for classification and edge cases.
- Use source grounding and verification when claims must be supported. Ask for references to specific source passages and mark missing evidence.
- Decompose tasks when stages depend on intermediate results. Define what each stage produces and when to check it.
- Use targeted questions for missing decisions and explicit criteria for comparisons.

Give the primary technique, the task-specific reason, and a short example. Mention a second technique only when it solves a different challenge. Use placeholders for unknown facts. Do not run the task.
