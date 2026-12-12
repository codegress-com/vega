[Vega](../README.md) / [Documentation](README.md) / User guide

# Work with prompts in Vega

Start with the task you want to accomplish. In the assistant's chat, type `$vgx-` followed by the skill name in Codex or `/vgx-` followed by the name in Claude Code. In a terminal, use `vgx` and the command shown below. [Install and connect your assistant](install.md) first.

| What you want to do | Skill | Terminal command | What comes back |
| --- | --- | --- | --- |
| Get an answer from a rough request | `vgx-run` | `vgx run` | The requested answer, or focused questions if essentials are missing |
| Prepare a prompt to reuse | `vgx-improve` | `vgx improve` | A copyable prompt, or questions needed to finish it |
| Check a draft prompt | `vgx-validate` | `vgx validate` | Findings and concrete fixes |
| Choose a technique for a task | `vgx-recommend` | `vgx recommend` | A technique, rationale, and a short example |
| Figure out what to ask for | `vgx-coach` | `vgx coach` | One question at a time, then a reusable prompt |
| Choose between two drafts | `vgx-compare` | `vgx compare` | A comparison and an example of how to test the drafts |

## Choose how much prompting help you need

Start with a direct request for everyday writing when you already know the message, recipient, and tone. Use Vega when your task involves source material, a decision, or an output you would otherwise need to explain in several turns. Give it the source and say which facts or constraints matter.

For recurring work, use `improve` to create a template. Try it on a typical input and on one with a missing detail. Compare the time to a usable result, including revisions. In the terminal, a successful `run` uses two model requests, which can add time and tokens to a simple task.

## Get an answer from a rough request

Name the deliverable and attach the material it depends on. For a table, name the columns and say what to do if a value is missing. In chat, paste the material or attach it using the host. In the CLI, repeat `--context <path>` for UTF-8 text files.

```sh
vgx run "Extract agreed tasks with owners and dates. Mark missing values." --context meeting-notes.txt --show-prompt
```

The terminal command uses one model request to draft a prompt and a separate request to answer the task. Both receive the relevant reference text. The chat skill prepares and applies the prompt in the current conversation. Ask to see the rewritten prompt in chat, or use `--show-prompt` at the terminal. If Vega asks for missing input, provide it in the next turn or rerun the terminal command with the additional details.

## Prepare a reusable prompt

Use `improve` when you already know the goal and want a clean draft. For a repeating weekly task, say which fields change between runs, such as the source notes. Use `coach` when decisions are still open. Describe what you want the output to help you do, answer one focused question at a time, and check the final scope and assumptions before saving the prompt.

```sh
vgx improve "Draft a reusable prompt for a weekly update from team notes."
vgx coach "Help me design a monthly report that identifies blockers."
```

## Review and compare drafts

Use `validate` to check goal, context, inputs, constraints, output, verification, and efficiency before running a draft. Use `recommend` when a specific problem needs an approach, such as using representative examples for a feedback taxonomy.

```sh
vgx validate --file draft.txt
vgx recommend "Classify requests whose categories sometimes overlap."
vgx compare --file prompt-a.txt --against prompt-b.txt
```

`compare` reviews the draft text and proposes a test. To judge real results, use identical input and the same model for both prompts. Include a realistic edge case. For a task table, a good edge case is an agreed task with an unspecified owner. Check the answers against the input before choosing a draft.

[Follow a worked example](tutorial/README.md) · [Understand the techniques](prompting.md) · [CLI reference](cli.md)
