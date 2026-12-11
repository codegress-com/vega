[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/install.md)

# Nainstalujte Vegu

## Než začnete

Nainstalujte [Node.js](https://nodejs.org/en/download) 22 nebo novější s npm. Ve Windows otevřete PowerShell, na macOS nebo Linuxu terminál.

Na macOS a Linuxu otevřete Terminál, ve Windows PowerShell, nebo terminál Linuxu, pokud používáte WSL. Každý příkaz vložte samostatně a potvrďte klávesou **Enter**.

## Instalace přes npm

1. Pokud je vaše verze [dostupná na npm](https://www.npmjs.com/package/@codegress/vega), spusťte `npm install --global @codegress/vega`. Otevřete nový terminál a spusťte `vgx --version`.
2. Ve složce, kde chcete Vegu používat, spusťte `vgx install --agent codex` nebo `vgx install --agent claude`.
3. Složku otevřete v nové relaci asistenta. V Codexu použijte `$vgx-run`, v Claude Code `/vgx-run`. Dovednosti využívají vaše stávající přihlášení k asistentovi.

## Použijte kopii zdrojového kódu

Máte-li přístup k repozitáři, naklonujte Vegu a otevřete terminál v její hlavní složce. Zdrojovou verzi ověříte příkazem `node bin/vgx.mjs --version`. Příkaz `npm install --global .` z této složky zpřístupní `vgx` i ve vašich vlastních složkách. Dovednosti pak nainstalujte podle postupu nahoře.

Pro volání modelu přímo z terminálu nastavte klíč v prostředí terminálu. [Příklady pro Bash, Zsh a PowerShell jsou v anglickém návodu](../install.md#4-set-up-the-standalone-cli). Aktualizaci provedete zopakováním instalace. Při instalaci nových verzí dovedností spravovaných Vegou přidejte `--update`. [Vyzkoušejte první zadání](tutorial.md).
