[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/install.md)

# Nainstalujte Vegu

## Instalace pomocí asistenta

Otevřete místní relaci v Codexu, Claude Code nebo jiném asistentovi, který umí na vašem počítači spouštět příkazy. Zkopírujte celý blok a vložte ho do chatu asistenta.

```text
Nainstaluj Vegu a připoj ji k tomuto asistentovi v právě otevřené složce projektu. Ověř
Node.js 22+ a npm. Pokud nevíš, o kterou složku jde, zeptej se.

Spusť npm install --global @codegress/vega. Když balíček není dostupný a mám
oficiální kopii Vegy, místo příkazu vgx použij node s úplnou cestou k jejímu
bin/vgx.mjs. Ze složky mého projektu spusť vgx install --agent codex pro Codex nebo vgx
install --agent claude pro Claude Code. U jiného asistenta ověř podporu SKILL.md a
zjisti jeho složku pro dovednosti. Pokud umí ruční instalaci, zkopíruj do ní složky
vgx-* z oficiálního balíčku nebo repozitáře bez přepsání existujících dovedností. Pokud
je asistent neumí načíst, řekni mi to.

Ověř vgx --version a soubory nainstalovaných dovedností. Řekni mi, jak asistenta
restartovat, otevřít projekt a použít $vgx-do v Codexu nebo /vgx-do v Claude Code. Po
instalaci skonči. Dovednosti v chatu využívají stávající přihlášení asistenta. Kvůli
ověření nevyžaduj klíč k API a neposílej žádný požadavek na model.
```

Pokud asistent nemůže spouštět místní příkazy nebo instalaci nedokončí, použijte níže uvedený postup pro terminál.

## Než začnete

Nainstalujte [Node.js](https://nodejs.org/en/download) 22 nebo novější s npm. Ve Windows otevřete PowerShell, na macOS nebo Linuxu terminál.

Na macOS a Linuxu otevřete Terminál, ve Windows PowerShell, nebo terminál Linuxu, pokud používáte WSL. Každý příkaz vložte samostatně a potvrďte klávesou **Enter**.

## Instalace přes npm

1. Spusťte `npm install --global @codegress/vega`. Pro výslovný výběr nejnovější alfa verze použijte `@codegress/vega@alfa`. Otevřete nový terminál a spusťte `vgx --version`. Následující příkazy vyžadují verzi `0.1.1-alfa` nebo novější.
2. Ve složce, kde chcete Vegu používat, spusťte `vgx install --agent codex` nebo `vgx install --agent claude`.
3. Složku otevřete v nové relaci asistenta. V Codexu zadejte `$vgx-do`, v Claude Code `/vgx-do` a připojte zadání. Dovednosti využívají vaše stávající přihlášení k asistentovi.

## Použijte kopii zdrojového kódu

Naklonujte Vegu a otevřete terminál v hlavní složce repozitáře. Zdrojovou verzi ověříte příkazem `node bin/vgx.mjs --version`. Příkaz `npm install --global .` z této složky zpřístupní `vgx` i ve vašich vlastních složkách. Ve složce svého projektu spusťte instalační příkaz z kroku 2.

Pro volání modelu přímo z terminálu nastavte klíč v prostředí terminálu. [Příklady pro Bash, Zsh a PowerShell jsou v anglickém návodu](../install.md#4-set-up-the-standalone-cli). Při aktualizaci z `0.1.0-alfa` zopakujte instalaci balíčku i dovedností. Instalátor přidá nové názvy vedle dříve nainstalovaných dovedností. Existující soubory spravované Vegou aktualizujete volbou `--update`. [Vyzkoušejte první zadání](tutorial.md).
