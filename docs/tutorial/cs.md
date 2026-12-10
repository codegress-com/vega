[Vega](../../README.md) / [Dokumentace](../README.md) / Praktický průvodce · [English](README.md) · [Záznam zkoušky](session.md)

# Ze zápisu ze schůzky k tabulce úkolů

Po schůzce potřebujete poslat týmu stručný přehled domluvených úkolů. V zápisu je odevzdání návrhu, kontrola rezervace místnosti a jedno otevřené datum. Na této ukázce si vyzkoušíte práci s podklady i kontrolu odpovědi.

## 1. Nainstalujte Vegu a otevřete složku

Použijte [instalační návod](../install.md) a otevřete novou relaci Codexu nebo Claude Code ve složce, do které jste nainstalovali skilly. Pokud příklad zkoušíte v terminálu, nastavte [API klíč](../install.md#4-set-up-the-standalone-cli).

## 2. Zadejte první požadavek

V Codexu vložte toto zadání. V Claude Code použijte na začátku `/vgx-run`.

> $vgx-run Ze zápisu připrav tabulku se sloupci Úkol, Kdo a Termín. Chybějící údaje označ „Neuvedeno“. Zápis: Klára pošle návrh do pátku. Je potřeba ověřit rezervaci místnosti. Datum zahájení zatím není rozhodnuto.

V odpovědi hledejte návrh a rezervaci místnosti. Při [prvním skutečném spuštění](session.md#first-request) model z otevřeného data zahájení odvodil ještě třetí úkol. Ověřte každý řádek proti zápisu.

## 3. Upřesněte pravidlo pro výběr úkolů

Zopakujte zadání a doplňte toto pravidlo.

> Vypiš pouze výslovně dohodnuté úkoly. Otevřený bod zařaď jedině tehdy, když zápis výslovně ukládá konkrétní krok. Termíny ponech podle zápisu.

Po [upřesnění v živé zkoušce](session.md#revised-request) tabulka obsahovala dva řádky:

| Úkol | Kdo | Termín |
| --- | --- | --- |
| Pošle návrh | Klára | do pátku |
| Ověřit rezervaci místnosti | Neuvedeno | Neuvedeno |

Zkontrolujte, že odpověď zachovala Kláru a původní termín, označila chybějící hodnoty u místnosti a z otevřeného data nevytvořila úkol.

Stejný postup si můžete vyzkoušet v kořenové složce klonu. Níže uvedený soubor obsahuje anglickou verzi zápisu. V zadání si můžete vyžádat výstup v češtině.

```sh
node bin/vgx.mjs run --show-prompt --context docs/tutorial/meeting-notes.txt "Vrať českou tabulku Úkol, Kdo a Termín. Vypiš pouze výslovně dohodnuté úkoly. Chybějící údaje označ Neuvedeno a termíny ponech podle zápisu."
```

Terminál vypíše přepsaný prompt na stderr a tabulku na stdout. V chatu můžete Vegu o přepsaný prompt požádat.

## 4. Připravte prompt na příště

Použijte `vgx-improve` a požádejte o šablonu s místem pro nový zápis. Když zatím nevíte, co má složitější report obsahovat, použijte `vgx-coach`. V [ukázce kouče](session.md#coaching-example) se Vega nejprve zeptala, jaké rozhodnutí má měsíční report vedoucímu usnadnit.

[Přehled pracovních postupů](../user-guide.md) · [Přehled technik](../prompting.md)
