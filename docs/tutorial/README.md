[Vega](../../README.md) / [Documentation](../README.md) / Walkthrough · [Česky](cs.md) · [Session record](session.md)

# Turn meeting notes into a task table

Imagine you are sending the team a short list of agreed tasks after a meeting. You have a draft due Friday, a room reservation that needs checking, and one unresolved date. Follow the example to see how to get a useful table and catch an extra task inferred from the notes.

## 1. Install Vega and open a project folder

Follow the [installation guide](../install.md). To follow the chat example, start a fresh Codex or Claude Code session in the project where you installed the skills. For the terminal path, set your [model credentials](../install.md#4-set-up-the-standalone-cli).

## 2. Try your first request

In Codex, paste the following request. In Claude Code, start it with `/vgx-run`.

> $vgx-run Turn these notes into a table with columns Task, Owner, and Due. Use “Not specified” for missing values. Notes: Klára will send the draft by Friday. The room reservation needs to be checked. The launch date is still undecided.

Look for the draft and room reservation. The [first live run](session.md#first-request) also turned the unresolved launch date into a new task. Check the table against the notes before using it.

## 3. Make the selection rule explicit

Repeat the request and add this rule.

> Include only explicitly agreed tasks. Include an unresolved item only when the notes explicitly call for an action on it. Keep relative deadlines as written.

The [second live run](session.md#revised-request) returned two rows. A result in English should meet this check:

| Task | Owner | Due |
| --- | --- | --- |
| Send the draft | Klára | By Friday |
| Check the room reservation | Not specified | Not specified |

Check that Klára and “by Friday” come from the notes, the room row marks both missing values, and the undecided date produces no row.

To try the same task from the terminal, run the following in a Vega checkout. Use `vgx` in place of `node bin/vgx.mjs` if you installed it globally.

```sh
node bin/vgx.mjs run --show-prompt --context docs/tutorial/meeting-notes.txt "Create a table with columns Task, Owner, and Due. Include only explicitly agreed tasks. Use 'Not specified' for missing values. Keep relative deadlines as written."
```

The rewritten prompt appears on stderr and the table appears on stdout. In an interactive chat, you can ask Vega to show the rewritten prompt.

## 4. Save the prompt for next time

Ask `vgx-improve` to rewrite your refined request as a reusable prompt with a placeholder for the notes. When you need help deciding what a larger report is for, start with `vgx-coach`. In the [coaching example](session.md#coaching-example), Vega asked what decision the monthly report should help the team lead make.

[Choose another workflow](../user-guide.md) · [Explore prompting techniques](../prompting.md)
