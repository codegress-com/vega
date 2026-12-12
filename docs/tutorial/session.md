[Vega](../../README.md) / [Walkthrough](README.md) / Session record · [Česky](cs.md)

# Vega walkthrough session

These excerpts are from three separate live requests with Codex CLI 0.146.0 on macOS, using Vega revision `4b0dc6e`. Each request ran in a temporary folder with the Codex skills installed. The notes and names are synthetic. Below are the original Czech prompts and final replies. The skill recorded as `vgx-run` is now called `vgx-do`.

## First request

> $vgx-run Ze zápisu připrav tabulku se sloupci Úkol, Kdo a Termín. Chybějící údaje označ „Neuvedeno“. Zápis: Klára pošle návrh do pátku. Je potřeba ověřit rezervaci místnosti. Datum zahájení zatím není rozhodnuto.

| Úkol | Kdo | Termín |
| --- | --- | --- |
| Poslat návrh | Klára | Do pátku |
| Ověřit rezervaci místnosti | Neuvedeno | Neuvedeno |
| Rozhodnout datum zahájení | Neuvedeno | Neuvedeno |

The last row inferred an action from an open decision. The revised request spells out what to include.

## Revised request

> $vgx-run Vypiš pouze výslovně dohodnuté úkoly do tabulky Úkol, Kdo a Termín. Otevřený bod zařaď jedině tehdy, když zápis výslovně ukládá konkrétní krok. Chybějící údaje označ „Neuvedeno“, termíny ponech podle zápisu. Vrať pouze tabulku. Zápis: Klára pošle návrh do pátku. Je potřeba ověřit rezervaci místnosti. Datum zahájení zatím není rozhodnuto.

| Úkol | Kdo | Termín |
| --- | --- | --- |
| Pošle návrh | Klára | do pátku |
| Ověřit rezervaci místnosti | Neuvedeno | Neuvedeno |

Both rows have an explicit action in the source. The draft keeps its owner and relative due date. The reservation row marks the missing owner and time.

## Coaching example

> $vgx-coach Pomoz mi sestavit opakovaně použitelný prompt pro měsíční report z týmových poznámek. Report bude číst vedoucí týmu. Začni jednou otázkou.

> Jaké rozhodnutí nebo akci má měsíční report vedoucímu týmu především usnadnit?

The question narrows the purpose of the report before Vega drafts the prompt.

[Walkthrough](README.md) · [Český průvodce](cs.md)
