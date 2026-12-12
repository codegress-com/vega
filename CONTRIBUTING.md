# Report issues and share feedback

Vega maintainers handle all repository changes and pull requests. Use GitHub Issues to ask a question, report a problem, or propose a change. Check for an existing issue before opening a new one and add relevant information there when it covers the same topic. [Search existing issues](https://github.com/codegress-com/vega/issues)

| What you need | What to include |
| --- | --- |
| [Ask a question](https://github.com/codegress-com/vega/issues/new?template=question.yml) | What you are trying to do and where you got stuck |
| [Report a problem](https://github.com/codegress-com/vega/issues/new?template=bug_report.yml) | The command or skill, expected result, actual result, and a synthetic example |
| [Suggest an improvement](https://github.com/codegress-com/vega/issues/new?template=feature.yml) | The task and what a better outcome would let you do |

Write in English. Share relevant excerpts and remove credentials and personal information. For a security concern, follow the [security reporting instructions](SECURITY.md).

## Maintainer workflow

Start from `main` on a topic branch and open a pull request. Run `npm run check`. Record the commands, environments, and scenarios covered. When behavior changes, update the affected guides and link them in the pull request. Resolve review conversations and wait for the **Required CI** check before squash-merging.

[Development and release process](docs/development.md) · [Engineering policy](policies/engineering.md)
