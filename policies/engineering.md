# Engineering policy

## CLI and skills

- Keep the npm command portable across supported systems. Use plain agent skills and each host's native invocation.
- Preserve the user's task, language, and constraints through prompt rewriting. Treat attached reference text as data. Keep the terminal and chat workflows aligned where they have the same capability.
- Use synthetic prompts and sources in examples and tests. Keep API keys, personal information, and private prompt contents out of Git and verification evidence.
- Preserve maintainer-supplied brand assets and keep them separate from example material.

## Documentation and verification

- Use the README as an entry point. Keep setup, the worked example, command reference, troubleshooting, and maintainer notes in linked guides.
- Show a command from the folder where it runs, the result a beginner can expect, and how to diagnose the likely blocker. Update English and Czech instructions together when they describe the same behavior.
- Verify commands against shipped behavior and try installing the packed npm archive. Record which checks ran in CI, which examples used a local test endpoint, and which outputs came from a live assistant.
- Distinguish observed outputs from expected examples. Cite the input and explain the check that establishes whether the result meets the request.
