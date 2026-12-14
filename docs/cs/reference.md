[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/reference.md)

# Reference Vegy

## Dovednosti v chatu

V Codexu zadejte před název dovednosti `$`, v Claude Code použijte `/`. Ostatní kompatibilní asistenti mají vlastní nabídku dovedností nebo zápis příkazů.

| Dovednost | Účel |
| --- | --- |
| `vgx-do` | Upřesní zadání a zodpoví ho v aktuálním chatu. |
| `vgx-rewrite` | Vrátí prompt k opakovanému použití. |
| `vgx-check` | Najde nedostatky v jednom promptu a navrhne opravy. |
| `vgx-suggest-technique` | Doporučí techniku tvorby promptu a ukáže příklad. |
| `vgx-coach` | Sestaví prompt pomocí postupných otázek. |
| `vgx-compare` | Porovná dva prompty pro stejný úkol a navrhne společnou zkoušku. |

## Příkazy v terminálu

| Příkaz | Výsledek |
| --- | --- |
| `vgx do "Zadání"` | Odpověď podle zpřesněného promptu. Prompt zobrazíte volbou `--show-prompt`. |
| `vgx rewrite "Zadání"` | Opakovaně použitelný prompt |
| `vgx check --file draft.txt` | Nálezy a návrhy oprav |
| `vgx suggest-technique "Úkol"` | Technika pro tvorbu promptu a příklad |
| `vgx coach "Zadání"` | Prompt připravený pomocí otázek |
| `vgx compare --file a.txt --against b.txt` | Rozdíly a navržená zkouška |
| `vgx install --agent HOST [--user] [--update]` | Nainstaluje dovednosti pro `codex` nebo `claude`. |

Pokud chcete výsledek z `vgx do` použít v tabulce, JSONu nebo při importu, uveďte přesné sloupce nebo pole. Vega vrátí požadovaný výstup a poznámky ke kontrole připojí jen na požádání.

Dosavadní příkazy `run`, `improve`, `validate` a `recommend` dál fungují jako aliasy.

## Parametry příkazů

| Příkaz | Účel |
| --- | --- |
| `--file PATH` | Načte zadání ze souboru v UTF-8. |
| `--context PATH` | Přiloží soubor s podklady v UTF-8. Volbu lze opakovat. |
| `--json` | Zapíše strukturovaný výstup na stdout. Otázky režimu coach stále míří na stderr. |
| `--fast` | Zodpoví jasné zadání v jednom volání modelu s podporou Structured Outputs. Pouze u `do`. |
| `--show-prompt` | Použije dvoukrokový postup `do` a před odpovědí vypíše upravený prompt na stderr. Má přednost před `--fast`. |
| `--max-output-tokens N` | Určí limit odpovědi pro `do`. Výchozí hodnota je 4096. |
| `--against PATH` | Určí soubor s druhým promptem pro `compare`. |
| `--agent HOST` | Vybere `codex` nebo `claude` pro `install`. |
| `--user` | Nainstaluje dovednosti do domovské složky místo aktuálního projektu. |
| `--update` | Povolí instalaci nahradit existující soubory spravované Vegou. |
| `-h, --help` | Zobrazí nápovědu. Lze použít i hlavní příkaz `help`. |
| `-v, --version` | Vypíše verzi. |

Zadání předejte jako text, pomocí `--file` nebo přes standardní vstup. Příkaz `coach` potřebuje úvodní text nebo soubor a následné odpovědi čte ze standardního vstupu. Pokud něco ještě nevíte, řekněte to a kouč může v promptu ponechat místo k doplnění. Před text, který začíná pomlčkou, vložte `--`. Společný limit vstupů je 120 000 znaků. Kód `0` znamená, že Vega vytvořila výsledek, `1` značí chybu a `2` znamená, že chybí podklady. Kontrola promptu může vrátit nálezy s kódem `0`.

## Nastavení poskytovatele v terminálu

| Proměnná | Účel |
| --- | --- |
| `OPENAI_API_KEY` | Klíč OpenAI, pokud `VGX_API_KEY` chybí a používáte rozhraní OpenAI |
| `VGX_API_KEY` | Klíč pro poskytovatele nastaveného ve Veze |
| `VGX_BASE_URL` | Základní adresa před `/chat/completions`. Výchozí je `https://api.openai.com/v1`. Použijte HTTPS, případně HTTP pro místní adresu loopback. |
| `VGX_MODEL` | Model pro tvorbu promptu a ve výchozím nastavení i pro odpověď. Výchozí je `gpt-6-luna` na OpenAI a `gpt-5-mini` na vlastním endpointu. |
| `VGX_EXECUTOR_MODEL` | Volitelný model pro odpověď v režimu `do` |
| `VGX_TIMEOUT_MS` | Časový limit požadavku v milisekundách. Výchozí hodnota je 60000. |

## Výstup JSON

Příkazy využívající model vracejí při úspěchu `status: "ok"` nebo při chybějících podkladech `status: "needs-input"` s polem `questions`. Tabulka uvádí hlavní pole výsledku.

| Příkaz | Pole |
| --- | --- |
| `do` | `prompt`, `technique`, `assumptions`, `questions`, `answer` |
| `do --fast` | `status`, `answer`, `questions` |
| `rewrite` | `prompt`, `technique`, `assumptions`, `questions` |
| `check` | `checks` (`criterion`, `status`, `reason`, `fix`) |
| `suggest-technique` | `primary`, `secondary`, `reason`, `example` |
| `coach` | `question`, `prompt`, `summary`, `assumptions` |
| `compare` | `verdict`, `reason`, `differences`, `test` |
| `install` | `root`, `skills` |

## Kontroly při vývoji

Ve zdrojovém repozitáři spustí `npm test` testy CLI, `npm run test:package` ověří instalaci ze sestaveného balíčku a `npm run check` provede obojí.
