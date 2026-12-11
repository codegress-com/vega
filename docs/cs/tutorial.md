[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/tutorial.md)

# Převeďte poznámky z porady na seznam úkolů

[Nainstalujte Vegu do složky projektu](install.md) a otevřete tuto složku v asistentovi.

1. V Codexu pošlete následující příklad. V Claude Code začněte příkazem `/vgx-run`.

   > $vgx-run Vytvoř tabulku se sloupci Úkol, Kdo a Termín. Zahrň pouze dohodnuté úkoly. U chybějících údajů napiš „Neuvedeno“. Poznámky: Klára pošle návrh do pátku. Je potřeba ověřit rezervaci místnosti. Datum spuštění zatím není rozhodnuté.

2. Porovnejte tabulku s poznámkami. Měla by obsahovat dva úkoly. Klára a „do pátku“ patří k návrhu. U ověření rezervace chybí osoba i termín. Nerozhodnuté datum spuštění nemá vytvořit úkol.
3. Pokud model přidá úkol navíc, zopakujte zadání s pravidlem „Nerozhodnutou věc zahrň jen tehdy, když poznámky výslovně říkají, že s ní má někdo něco udělat.“ Pokud se Vega doptá, odpovězte podle poznámek nebo uveďte, které údaje mají zůstat nevyplněné.

[Připravte prompt pro další porady](how-to.md#uložte-si-prompt-pro-příště) · [Původní cvičení v češtině](../tutorial/cs.md)
