[Vega](../README.md) / [Documentation](README.md) / Prompting techniques

# How Vega chooses a technique

Vega starts with the user's deliverable and uses the least complex technique that makes it easier to obtain or verify. A clear instruction may be enough for a small drafting task. A recurring extraction or decision-support task needs more explicit requirements.

| What makes the task difficult | Useful technique |
| --- | --- |
| The action and deliverable are already clear | Direct instruction |
| Another person or system expects a particular format | Explicit sections, columns, or schema |
| The distinction between categories or styles is difficult to describe | A representative example or several contrasting examples |
| Claims must follow from supplied material | Source grounding and a rule for missing evidence |
| Work depends on intermediate results | Decomposition with checkpoints |
| Important claims or figures need a check | Verification against evidence |
| A missing decision would change the deliverable | Focused questions |
| Several options need to be weighed | Alternatives compared against explicit criteria |

## Example

**Request.** “Turn meeting notes into a task list.”

**Improved prompt.** “Using the supplied meeting notes, list agreed actions in a Markdown table with columns Action, Owner, and Due. Use ‘Unspecified’ wherever the notes omit an owner or deadline. Keep the notes' wording for relative deadlines and omit items where no action was agreed.”

**Test.** Try notes containing “Taylor will send the draft Friday. The launch date is still open.” An acceptable table contains one action assigned to Taylor, preserves “Friday”, and omits the unresolved date.

For prompts you plan to reuse, keep the prompt, representative inputs, and observable pass criteria together. Use the same input and model when comparing two revisions. Include an incomplete example and check the response against the original input. `vgx compare` proposes a test, and `vgx validate` identifies places where the prompt could make the output hard to check.

For more background, see the [OpenAI prompt engineering guide](https://developers.openai.com/api/docs/guides/prompt-engineering).
