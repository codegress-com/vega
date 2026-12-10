[Vega](../README.md) / [Documentation](README.md) / Installation

# Install Vega

Vega has two entry points. `vgx` runs in a terminal and sends AI requests to a configured provider. The `vgx-*` skills run in Codex or Claude Code with the assistant's existing login and model. You can use either on its own.

## 1. Check Node.js

Install [Node.js 22 or newer](https://nodejs.org/en/download), including npm. Open Terminal on macOS or Linux, or PowerShell on Windows. Run:

```sh
node --version
npm --version
```

With a coding assistant, you can paste this request into a local session that can open files and run commands.

> Help me install Vega using its installation guide. Check Node.js and npm in this environment, start from the available checkout or npm package, and install the skill for this assistant. Show me how to start vgx-run from my project.

## 2. Open a checkout or install the npm command

### From a source checkout

Use a GitHub account with access to the [Vega repository](https://github.com/codegress-com/vega). Clone it, then run the source command from the new folder:

```sh
git clone https://github.com/codegress-com/vega.git
cd vega
node bin/vgx.mjs --version
node bin/vgx.mjs --help
```

The version and help should print without a model key. To install the source checkout as the global `vgx` command, run `npm install --global .` in the Vega checkout. This makes the command available from your own project folder.

### From npm

Once a version is [published to the registry](https://www.npmjs.com/package/@codegress/vega), install it and open a fresh terminal:

```sh
npm install --global @codegress/vega
vgx --version
```

Before the first registry release, use a source checkout. If you have the release archive, run `npm install --global ./codegress-vega-0.1.0.tgz` from its folder, using the filename you downloaded.

## 3. Connect your assistant

Open the folder where you want to use Vega. In a terminal in **that folder**, run the command for your assistant:

| Assistant | Install in the current folder | Start in the assistant's chat |
| --- | --- | --- |
| Codex | `vgx install --agent codex` | `$vgx-run` |
| Claude Code | `vgx install --agent claude` | `/vgx-run` |

For setup directly from a checkout without a global command, run `node /absolute/path/to/vega/bin/vgx.mjs install --agent codex` from your own project folder. Use the full path to the checkout's file and select `claude` for Claude Code. Use `--user` to install for all your projects.

Open a fresh assistant session in the project folder. Enter `$vgx-run` or `/vgx-run` followed by a request, such as “Write a one-sentence welcome for a new teammate.” [Check skill discovery](troubleshooting.md#installation-and-skill-discovery) if the assistant cannot find it.

## 4. Set up the standalone CLI

The skills use the assistant's login. To send model requests through `vgx` yourself, set an API key in the terminal environment. For OpenAI, set `OPENAI_API_KEY` in the shell that will run Vega.

On macOS or Linux with Bash or Zsh, run the first line, paste the key at the hidden input, and press **Enter**. Then run the second line.

```sh
read -rs OPENAI_API_KEY
export OPENAI_API_KEY
```

On Windows, use the [masked input option in PowerShell 7.1 or later](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host?view=powershell-7.5#-maskinput). Then run:

```powershell
$env:OPENAI_API_KEY = Read-Host -MaskInput 'OpenAI API key'
```

Then try `vgx improve "Draft a one-sentence welcome for a new teammate."` in that terminal. You should get a rewritten prompt. See [model configuration](cli.md#model-configuration) for custom endpoints and separate models.

## Update Vega

Update the npm command with the same install command, or update your source checkout and reinstall it if you made it global. Rerun your skill installation command with `--update` for skills that were previously installed by Vega. Move edited copies elsewhere first to preserve them.

[Try the walkthrough](tutorial/README.md) · [Troubleshooting](troubleshooting.md)
