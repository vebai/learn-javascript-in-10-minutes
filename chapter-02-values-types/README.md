# Chapter 2 — Values, Variables and Types

[Repository overview](../README.md) · [Getting started](../README.md#getting-started) · [Additional examples](additional-excerpts.md)

## Objective

Store product data using `const` and `let`, then observe reassignment and value types.

## Before you begin

A desktop browser and an editor/playground are sufficient. No installation or account is required for the browser console examples. Use a separate practice page, not an authenticated or sensitive website. For optional local execution, install Node.js 22 or 24 and download the repository.

## Run in the browser (recommended)

1. Open [`product-summary.js`](product-summary.js) and copy its complete source (use GitHub's Raw view if helpful).
2. Open the JavaScript editor in the book's browser playground or the Console in your browser's developer tools on a separate practice page. Paste only code you have read and understand; respect any browser paste protection rather than bypassing it.
3. Run the listing and inspect the console. Use a fresh playground or page when repeating independent declarations.

## Run locally (optional)

**Where to run:** macOS Terminal or Windows PowerShell/Command Prompt at the downloaded repository root. Lines beginning with `#` explain the commands; in Command Prompt, enter only the command lines.

```bash
# Enter the example folder from the repository root.
cd chapter-02-values-types
# Run the variable example and show the reassigned price.
node product-summary.js
```

Skip the first command if you are already in the chapter folder. Node executes a standalone listing; browser-specific debugging still requires the browser.

## Expected outcome and verification

```text
Notebook: £6
In stock: true
```

In a fresh session, compare the original price with the reassigned value. The intentional `const` reassignment example throws an error; it does not mean the entire book program is broken.

## If something goes wrong

Check that you ran the complete listing, not an output block. A missing file means the terminal is in the wrong folder. A duplicate declaration can mean an earlier example is still in the same session; start a fresh practice context. See [troubleshooting](../docs/troubleshooting.md) for more details.

[Additional examples](additional-excerpts.md) preserve the book's code excerpts and console evidence. Independent listings should be run individually; deliberate failures are labelled in the book. Use a practice copy when changing code.

[← Previous guide](../chapter-01-browser/README.md) · [Next guide →](../chapter-03-decisions/README.md)

If using a terminal, return to the repository root with `cd ..` before starting the next chapter.
