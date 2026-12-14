[Vega](../../README.md) · [Dokumentace](README.md) · [English](../en/explanation.md)

# Jak Vega převádí zadání na odpověď

Ve výchozím režimu příkaz `do` nejprve sestaví prompt ze zadání a dodaných podkladů. Jakmile má dost informací, pošle vzniklý prompt modelu k zodpovězení. Pro přípravu samotného promptu použijte `rewrite`. Pokud si rozhodnutí potřebujete ujasnit pomocí několika otázek, použijte `coach`.

V asistentovi využívají dovednosti jeho stávající relaci s modelem. V terminálu Vega posílá zadání i připojený text nastavenému poskytovateli. Používejte jen materiály, které mu smíte předat. Než podle odpovědi začnete jednat, zkontrolujte ji proti podkladům.

## Kdy se vyplatí zadání zpřesnit

U běžné zprávy, u které znáte sdělení, příjemce i tón, začněte přímým zadáním. Vegu použijte, když pracujete s podklady, připravujete rozhodnutí nebo byste požadovaný výstup vysvětlovali v několika kolech. Přiložte podklady a uveďte fakta či omezení, na kterých záleží.

Pro opakovanou práci vytvořte šablonu pomocí `rewrite`. Zkuste ji na běžném vstupu i na příkladu s chybějícím údajem. Porovnejte čas do použitelného výsledku včetně oprav. Ve výchozím režimu volá `do` u úplného zadání model dvakrát. U jasného zadání pošle `do --fast` jeden požadavek s využitím Structured Outputs. Skutečná spotřeba tokenů a cena závisejí na zadání, cache a modelu.

[Jak Vega vybírá techniku pro tvorbu promptu v angličtině](../prompting.md)
