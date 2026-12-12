[Vega](../../README.md) · [Documentation](README.md) · [Česky](../cs/install.md)

# Install Vega

## Before you start

Install [Node.js](https://nodejs.org/en/download) 22 or later with npm. On Windows, open PowerShell. On macOS or Linux, open Terminal.

Open Terminal on macOS or Linux, PowerShell on Windows, or your Linux terminal if you use WSL. Run each command separately and press **Enter** after it.

## Install with npm

1. If your version is available [on npm](https://www.npmjs.com/package/@codegress/vega), run `npm install --global @codegress/vega`. Open a new terminal and run `vgx --version`.
2. From the folder where you want to use Vega, run `vgx install --agent codex` or `vgx install --agent claude`.
3. Reopen that folder in a fresh assistant session. Start `$vgx-run` in Codex or `/vgx-run` in Claude Code. The skills use the assistant's existing login.

## Use a source checkout

With repository access, clone Vega and open a terminal in its root. Run `node bin/vgx.mjs --version` to check the source CLI. Run `npm install --global .` there if you want to use `vgx` from your own folders, then install the skills as above.

For terminal model calls, configure the [provider and key](../install.md#4-set-up-the-standalone-cli). Keep keys in your terminal environment. To update Vega, repeat the install and use `--update` when reinstalling managed skills. [Try a first prompt](tutorial.md).
