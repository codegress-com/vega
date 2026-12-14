[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/explanation.md)

# How Vega turns a request into an answer

By default, `do` first designs a prompt from your request and supplied context. Once it has enough information, it sends the resulting prompt for an answer. Use `rewrite` if you want the prompt itself, or `coach` to work through the decision in several questions.

In the assistant, the skills use the assistant's model session. In the terminal, Vega sends your request and any attached text to the configured provider. Use only material you are allowed to share with that provider. Check the answer against the source before acting on it.

## When the extra step helps

Use a direct request for everyday writing when you already know the message, recipient, and tone. Use Vega when your task involves source material, a decision, or an output you would otherwise need to explain in several turns. Give it the source and say which facts or constraints matter.

For recurring work, use `rewrite` to create a template. Try it on a typical input and on one with a missing detail. Compare the time to a usable result, including revisions. The default `do` workflow uses two model requests for a complete task. For a clear request, `do --fast` sends one request using Structured Outputs. Actual token use and cost depend on the prompt, cache, and model.

[How Vega chooses a prompting technique](../prompting.md)
