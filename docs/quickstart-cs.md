# Vega v praxi

Vega upraví zadání napsané vlastními slovy a použije nový prompt k vytvoření odpovědi. Umí také prompt připravit k opakovanému použití, zkontrolovat ho nebo vás provést jeho sestavením.

## Použití v chatu

Potřebujete Node.js 22 nebo novější. V adresáři projektu nainstalujte npm balíček a skilly pro prostředí, ve kterém pracujete.

```sh
npm install -g @codegress/vega
vgx install --agent claude
vgx install --agent codex
```

V Claude Code napište `/vgx-run Ze zápisu připrav tabulku úkolů, odpovědných osob a termínů.` V Codexu použijte `$vgx-run` se stejným zadáním. Podklady přidejte do konverzace. Pokud chybí důležitý podklad nebo rozhodnutí, skill se doptá. Výsledek vzniká v běžné odpovědi chatu a používá přihlášení a model daného nástroje.

## Použití v terminálu

Nastavte proměnnou `OPENAI_API_KEY` a spusťte:

```sh
vgx run "Ze zápisu připrav tabulku úkolů, lidí a termínů. Chybějící hodnoty označ." --context zapis.txt
vgx improve "Z týdenních poznámek navrhni stručný report pro vedoucí týmu"
vgx validate --file muj-prompt.txt
vgx recommend "Potřebuji konzistentně třídit zákaznické připomínky"
vgx coach "Pomoz mi vymyslet prompt pro pravidelný projektový status"
vgx compare --file prompt-a.txt --against prompt-b.txt
```

Příkaz `run` samostatně sestaví prompt a následně ho použije k odpovědi. Přidejte `--show-prompt`, chcete-li přepis vidět. Přes `--json` dostanete strojově čitelný výstup. Příkaz `improve` se hodí, když chcete výsledný prompt zkontrolovat, uložit nebo použít jinde. `coach` se ptá po jedné otázce a odevzdá hotový prompt.

Pokud pracujete přímo s klonem repozitáře, použijte místo `vgx` příkaz `node bin/vgx.mjs`. Parametry poskytovatele a návratové kódy jsou v [hlavní dokumentaci](../README.md).
