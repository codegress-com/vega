[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/install.md)

# Install Vega

## Install with a coding assistant

Open a local chat in Codex, Claude Code, or another coding assistant that can run commands on your computer. Copy the whole block and paste it into the assistant’s chat.

```text
Install Vega and connect it to this coding assistant for the project folder I have open.
Check Node.js 22+ and npm. If the folder is unclear, ask which project should get the
skills.

Run npm install --global @codegress/vega. If the package is unavailable and I
have the official Vega checkout, use node with the absolute path to its bin/vgx.mjs as
the vgx command. Run vgx install --agent codex for Codex or vgx install --agent claude
for Claude Code from my project folder. Another assistant needs SKILL.md support: verify
its skill directory and, if the host supports manual installation, copy the vgx-* skill
folders from the official package or checkout without overwriting existing skills. If
the host cannot load them, tell me.

Verify vgx --version and the installed skill files. Tell me how to restart the
assistant, open my project, and use $vgx-do in Codex or /vgx-do in Claude Code. Stop
after setup. The chat skills use the assistant's existing login. Do not ask for API
keys or make an API call to verify installation.
```

If the assistant cannot run commands locally or cannot complete setup, follow the terminal steps below.

## Before you start

Install [Node.js](https://nodejs.org/en/download) 22 or later with npm. On Windows, open PowerShell. On macOS or Linux, open Terminal.

Open Terminal on macOS or Linux, PowerShell on Windows, or your Linux terminal if you use WSL. Run each command separately and press **Enter** after it.

## Install with npm

1. Run `npm install --global @codegress/vega`. To select the latest alpha explicitly, use `@codegress/vega@alfa`. Open a new terminal and run `vgx --version`. The commands below require `0.1.1-alfa` or later.
2. From the folder where you want to use Vega, run `vgx install --agent codex` or `vgx install --agent claude`.
3. Reopen that folder in a fresh assistant session. Enter `$vgx-do` in Codex or `/vgx-do` in Claude Code, followed by your request. The skills use the assistant's existing login.

## Use a source checkout

Clone Vega and open a terminal in its root. Run `node bin/vgx.mjs --version` to check the source CLI. Run `npm install --global .` there if you want to use `vgx` from your own folders, then run the install command from step 2 in your own project folder.

For terminal model calls, configure the [provider and key](../install.md#4-set-up-the-standalone-cli). Keep keys in your terminal environment. To update from `0.1.0-alfa`, repeat the npm and skill installation commands. The installer adds the new names alongside any skills you already installed. Use `--update` to refresh existing Vega-managed files. [Try a first prompt](tutorial.md).
