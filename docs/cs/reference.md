[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/reference.md)

# Reference Vegy

| Příkaz | Výsledek |
| --- | --- |
| `vgx run "Zadání"` | Zpřesněný prompt a při dostatku podkladů odpověď |
| `vgx improve "Zadání"` | Opakovaně použitelný prompt |
| `vgx validate --file draft.txt` | Nálezy a návrhy oprav |
| `vgx recommend "Úkol"` | Technika pro tvorbu promptu a příklad |
| `vgx coach "Zadání"` | Prompt připravený pomocí otázek |
| `vgx compare --file a.txt --against b.txt` | Rozdíly a navržená zkouška |

Podklady přidáte přes `--context PATH`. U příkazu `run` zobrazí `--show-prompt` upravený prompt. Pro automatizaci je dostupný výstup `--json`. Návratový kód `2` značí, že `run` nebo `improve` potřebuje doplnit údaje. Aktuální možnosti vypíše `vgx --help`. [Úplný přehled CLI v angličtině](../cli.md) popisuje i nastavení poskytovatele, výstupy a návratové kódy.

## Nastavení poskytovatele v terminálu

| Proměnná | Účel |
| --- | --- |
| `OPENAI_API_KEY` | Klíč OpenAI, pokud `VGX_API_KEY` chybí a používáte rozhraní OpenAI |
| `VGX_API_KEY` | Klíč pro poskytovatele nastaveného ve Veze |
| `VGX_BASE_URL` | Základní adresa rozhraní kompatibilního s OpenAI |
| `VGX_MODEL` | Model pro tvorbu promptu a ve výchozím nastavení i pro odpověď |
| `VGX_EXECUTOR_MODEL` | Volitelný model pro odpověď v režimu `run` |
