# Chapter 4 — Repetition and Reusable Logic

[Repository overview](../README.md) · [Getting started](../README.md#getting-started) · [Additional examples](additional-excerpts.md)

## Objective

Apply a reusable function to three price values using a finite loop.

## Before you begin

A desktop browser and an editor/playground are sufficient. No installation or account is required for the browser console examples. Use a separate practice page, not an authenticated or sensitive website. For optional local execution, install Node.js 22 or 24 and download the repository.

## Run in the browser (recommended)

1. Open [`discounted-prices.js`](discounted-prices.js) and copy its complete source (use GitHub's Raw view if helpful).
2. Open the JavaScript editor in the book's browser playground or the Console in your browser's developer tools on a separate practice page. Paste only code you have read and understand; respect any browser paste protection rather than bypassing it.
3. Run the listing and inspect the console. Use a fresh playground or page when repeating independent declarations.

## Run locally (optional)

**Where to run:** macOS Terminal or Windows PowerShell/Command Prompt at the downloaded repository root. Lines beginning with `#` explain the commands; in Command Prompt, enter only the command lines.

```bash
# Enter the example folder from the repository root.
cd chapter-04-loops-functions
# Apply a 10% discount to each of the three values.
node discounted-prices.js
```

Skip the first command if you are already in the chapter folder. Node executes a standalone listing; browser-specific debugging still requires the browser.

## Expected outcome and verification

```text
Original: £5 → Discounted: £4.5
Original: £8 → Discounted: £7.2
Original: £12 → Discounted: £10.8
```

Change the discount to 0.2 and predict the result before running. JavaScript's number formatting in this example does not guarantee two decimal places. **Never execute the intentionally non-terminating loop** in the book.

## If something goes wrong

Check that you ran the complete listing, not an output block. A missing file means the terminal is in the wrong folder. A duplicate declaration can mean an earlier example is still in the same session; start a fresh practice context. See [troubleshooting](../docs/troubleshooting.md) for more details.

[Additional examples](additional-excerpts.md) preserve the book's code excerpts and console evidence. Independent listings should be run individually; deliberate failures are labelled in the book. Use a practice copy when changing code.

[← Previous guide](../chapter-03-decisions/README.md) · [Next guide →](../chapter-05-scope-closures/README.md)

If using a terminal, return to the repository root with `cd ..` before starting the next chapter.
