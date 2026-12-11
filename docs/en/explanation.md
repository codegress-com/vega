[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/explanation.md)

# How Vega turns a request into an answer

In `run`, Vega first designs a prompt from your request and supplied context. Once it has enough information, it sends the resulting prompt for an answer. Use `improve` if you want the prompt itself, or `coach` to work through the decision in several questions.

In the assistant, the skills use the assistant's model session. In the terminal, Vega sends your request and any attached text to the configured provider. Use only material you are allowed to share with that provider. Check the answer against the source before acting on it.

[How Vega chooses a prompting technique](../prompting.md)
