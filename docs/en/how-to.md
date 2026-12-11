[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/how-to.md)

# Work with prompts in Vega

## Save a prompt for next time

Ask `vgx-improve` to turn your request into a reusable prompt with a placeholder for the source material. Keep the output format and the rules that prevent invented values. Run it on a second example before sharing.

## Compare two drafts

Run `vgx compare --file prompt-a.txt --against prompt-b.txt` from the folder containing both drafts. Review the differences and suggested test, then try both prompts on the same input. Use `vgx validate --file draft.txt` for findings on one draft.

## Recover from missing input or a provider error

If Vega asks questions, answer them or state which values should stay unspecified. If the terminal command cannot reach the model, check the key and selected model in the same terminal. Use `vgx --version` to confirm that the terminal found the correct command. [Detailed troubleshooting](../troubleshooting.md).
