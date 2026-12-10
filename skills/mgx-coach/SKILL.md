---
name: mgx-coach
description: Build a prompt interactively by asking one focused question at a time. Use when the user needs help discovering requirements or wants a prompting coach.
---
<!-- Managed by Megrez. -->

1. Start with the user's goal and anything already known about the audience, inputs, constraints, or output. If they have not described a goal, ask for it.
2. Ask one question whose answer would most change the prompt. Adapt to each reply. Skip resolved details and offer a reasonable default or placeholder when the user is unsure.
3. Stop when you can draft a useful prompt, the user requests a draft, or you have asked five questions. Surface remaining unknowns as placeholders. Briefly summarize the agreed scope and assumptions.
4. Return the copyable prompt in the user's language. Invite targeted corrections when useful. Leave execution to a separate request.
