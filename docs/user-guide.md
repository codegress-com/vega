[Vega](../README.md) / [Documentation](README.md) / User guide

# Work with prompts in Vega

Start with the task you want to accomplish. In the assistant's chat, type `$vgx-` followed by the skill name in Codex or `/vgx-` followed by the name in Claude Code. In a terminal, use `vgx` and the command shown below. [Install and connect your assistant](install.md) first.

| What you want to do | Skill | Terminal command | What comes back |
| --- | --- | --- | --- |
| Get an answer from a rough request | `vgx-do` | `vgx do` | The requested answer, or focused questions if essentials are missing |
| Prepare a prompt to reuse | `vgx-rewrite` | `vgx rewrite` | A copyable prompt, or questions needed to finish it |
| Check a draft prompt | `vgx-check` | `vgx check` | Findings and concrete fixes |
| Choose a technique for a task | `vgx-suggest-technique` | `vgx suggest-technique` | A technique, rationale, and a short example |
| Figure out what to ask for | `vgx-coach` | `vgx coach` | One question at a time, then a reusable prompt |
| Choose between two drafts | `vgx-compare` | `vgx compare` | A comparison and an example of how to test the drafts |

## Get an answer from a rough request

Name the deliverable and attach the material it depends on. For a table, name the columns and say what to do if a value is missing. In chat, paste the material or attach it using the host. In the CLI, repeat `--context <path>` for UTF-8 text files.

```sh
vgx do "Extract agreed tasks with owners and dates. Mark missing values." --context meeting-notes.txt --show-prompt
```

By default, the terminal command uses one model request to draft a prompt and a separate request to answer the task. Both receive the relevant reference text. The chat skill prepares and applies the prompt in the current conversation. Ask to see the rewritten prompt in chat, or use `--show-prompt` at the terminal. If Vega asks for missing input, provide it in the next turn or rerun the terminal command with the additional details.

For a clear and complete terminal request, use `vgx do --fast "Write one sentence thanking our volunteers."` to send just one model request. This uses a [model with Structured Outputs](cli.md#model-configuration). To inspect a rewritten prompt, add `--show-prompt` to select the two-step workflow.

## Prepare a reusable prompt

Use `rewrite` when you already know the goal and want a clean draft. For a repeating weekly task, say which fields change between runs, such as the source notes. Use `coach` when decisions are still open. Describe what you want the output to help you do, answer one focused question at a time, and check the final scope and assumptions before saving the prompt. If you have not decided something yet, say so. Coach moves on and can leave a placeholder for that detail.

```sh
vgx rewrite "Draft a reusable prompt for a weekly update from team notes."
vgx coach "Help me design a monthly report that identifies blockers."
```

## Review and compare drafts

Use `check` to check goal, context, inputs, constraints, output, verification, and efficiency before running a draft. Use `suggest-technique` when a specific problem needs an approach, such as using representative examples for a feedback taxonomy.

```sh
vgx check --file draft.txt
vgx suggest-technique "Classify requests whose categories sometimes overlap."
vgx compare --file prompt-a.txt --against prompt-b.txt
```

`compare` reviews the draft text and proposes a test. To judge real results, use identical input and the same model for both prompts. Include a realistic edge case. For a task table, a good edge case is an agreed task with an unspecified owner. Check the answers against the input before choosing a draft.

[Follow a worked example](tutorial/README.md) · [Understand the techniques](prompting.md) · [CLI reference](cli.md)
