[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/how-to.md)

# Pracujte s prompty ve Veze

## Uložte si prompt pro příště

Požádejte `vgx-improve`, aby vytvořil opakovaně použitelný prompt s místem pro doplnění podkladů. Zachovejte výstupní formát i pravidla proti domýšlení údajů. Před sdílením jej zkuste na druhém příkladu.

## Porovnejte dvě verze

Ve složce s oběma verzemi spusťte `vgx compare --file prompt-a.txt --against prompt-b.txt`. Projděte rozdíly a navrženou zkoušku a potom zkuste oba prompty na stejném vstupu. Pro posouzení jedné verze použijte `vgx validate --file draft.txt`.

## Vyřešte chybějící údaje nebo potíže s modelem

Pokud se Vega doptává, odpovězte nebo řekněte, které údaje mají zůstat nevyplněné. Když příkaz nedosáhne na model, zkontrolujte klíč a vybraný model ve stejném terminálu. Pomocí `vgx --version` ověřte, že terminál našel správný příkaz. [Podrobné řešení potíží v angličtině](../troubleshooting.md).
