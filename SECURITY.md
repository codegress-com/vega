# Security

Report vulnerabilities privately through [GitHub Security Advisories](https://github.com/codegress-com/megrez/security/advisories/new). Include a minimal reproduction, the affected version, and the impact. Replace real credentials and sensitive prompt content with synthetic data.

Megrez's CLI sends the supplied text to the configured provider and validates model-built prompt data before using it. It keeps references separate from instructions, sends no tool definitions, and does not follow provider redirects. Use the CLI or installed skill only with services approved to receive your input.
