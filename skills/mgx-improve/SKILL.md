---
name: mgx-improve
description: Rewrite a raw task or rough prompt as a concise, reusable prompt without executing it. Use when the user wants a better version to copy or reuse.
---
<!-- Managed by Megrez. -->

1. Identify the intended action, relevant context, source inputs, meaningful constraints, and output the user will use. Preserve the user's language, facts, scope, and requirements.
2. Ask only for a missing decision or source that materially changes the deliverable. Use clear placeholders for inputs that vary between runs. Mark reasonable assumptions when necessary.
3. Use a direct instruction for straightforward tasks. Add examples, a schema, grounding rules, or verifiable steps only where they solve a specific problem.
4. Return the complete prompt in a copyable block. Briefly explain the most consequential change when helpful. Do not answer the underlying task.
