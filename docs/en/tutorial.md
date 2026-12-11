[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/tutorial.md)

# Turn meeting notes into a task table

[Install Vega in a project folder](install.md) and open that folder in your assistant.

1. In Codex, send the example below. In Claude Code, start it with `/vgx-run`.

   > $vgx-run Create a table with Task, Owner and Due columns. Include only agreed actions. Write “Not specified” for missing values. Notes: Klára will send the draft by Friday. The room reservation needs checking. The launch date is still undecided.

2. Compare the table with the notes. You should see two tasks. Klára and “by Friday” belong to the draft. The room reservation has no assigned owner or deadline. The unresolved launch date should produce no task.
3. If the model adds an action, repeat the request with “Include an unresolved item only when the notes explicitly call for an action on it.” If Vega asks for more input, answer from the notes or say what should stay unspecified.

[Prepare a reusable prompt](how-to.md#save-a-prompt-for-next-time) · [See the original exercise with terminal commands](../tutorial/README.md)
