# Troubleshooting your JavaScript examples

[Repository overview](../README.md) · [Getting started](../README.md#getting-started)

Start with the first meaningful console or Network error, not a rewrite of the program.

| Symptom | Check and small fix | Verify |
|---|---|---|
| `SyntaxError` | Check quotation marks, brackets and code versus sample output. Quick Start intentionally contains an invalid example. | Correct a practice copy and run it again. |
| Identifier has already been declared | Independent snippets may reuse a `const` or `let` name. Restart the practice context. | The original complete listing runs without duplicate declarations. |
| `ReferenceError: document is not defined` | DOM programs need a browser; do not run them directly in Node. | Open the local Chapter 8 HTML page or the HTTP-served Chapter 10 page. |
| Cannot read properties of null | Inspect the actual HTML ID against the selector and ensure the script loads after the element exists. The missing-ID example is deliberate. | The expected element renders after correcting a practice copy. |
| Local file cannot be loaded / failed to fetch | Chapter 10 needs an HTTP origin. Start the loopback server and open its HTTP URL rather than a file URL. | Network shows the intended `products.json` request. |
| `Failed to load products: 404` | Inspect the full request URL, serving directory and JSON filename. Playground asset paths differ. | Restore the file/path and call `loadProducts()`; HTTP 200 and list update. |
| JSON parse error | Check JSON syntax; do not paste JavaScript object notation that is invalid JSON. | Restore the original file and reload data. |
| `Product data is not an array.` / `Invalid product record.` | Check the JSON structure, numeric non-negative price and other field types against the supplied fixture. | A valid array loads; error status clears. |
| Search finds no products | Check the entered query and submit the form. A non-matching search is not the same as an empty catalogue. | Clear the field and submit; the loaded products return. |

Use a dedicated practice copy for intentional failures and restore the supplied source or fixture before continuing. Browser developer tools are not a system terminal; shell commands belong in Terminal or PowerShell, JavaScript in a JavaScript editor or appropriate browser Console.
