# Chapter 8 — Make a Web Page Interactive

[Repository overview](../README.md) · [Getting started](../README.md#getting-started) · [Additional examples](additional-excerpts.md)

## Objective

Connect HTML elements to JavaScript, handle form submissions and build a Product Explorer that renders and filters its in-memory product collection.

## Before you begin

Use a desktop browser and the supplied HTML/JavaScript files. The DOM examples require a webpage; **do not run `app.js` directly with Node.js or paste all HTML into the console**. No server, package manager or framework is required for Chapter 8.

## Where to run

Download the repository using [Getting started](../README.md#getting-started). Open the project's folder in Finder (macOS) or File Explorer (Windows). For each example below, open its **local** `index.html` in a browser. Keep the related `app.js` in the same folder. GitHub's HTML file view displays source, not the running page.

Alternatively, copy the complete HTML into the HTML editor and matching JavaScript into the JavaScript editor of a browser playground (or create the two actual project files there). If the playground runs JavaScript automatically, avoid loading a second duplicate script; verify the linked script path if using project files.

## Work through the examples

| Example | What to do | Expected evidence |
|---|---|---|
| [DOM structure](dom-structure/index.html) | Open page and inspect its nodes in developer tools. | HTML appears in Elements/Inspector. |
| [Minimal page](minimal-page/index.html) | Open page and inspect Console. | The title's text is logged. |
| [Create product](create-product/index.html) | Open page and inspect the product list. | Notebook — £5 appears as a list item. |
| [Out of stock](out-of-stock/index.html) | Inspect the generated list item and CSS class. | Ruler — £3 (out of stock) has the `out-of-stock` class. |
| [Search form](search-form/index.html) | Enter Notebook and submit. | You searched for: Notebook, without page navigation. |
| [Product Explorer](product-explorer/index.html) | Search and submit using the form. | Three items initially; the search changes the rendered list. |
| [Intentional missing-ID failure](debugging-missing-id/index.html) | Open page and check Console. | A TypeError occurs because `#products` is missing. |

## Verify Product Explorer

Open the locally downloaded Product Explorer HTML. Check that Notebook (£5.00), Pen (£2.00) and Ruler (£3.00) are displayed and Ruler has its out-of-stock styling. Submit these searches:

| Search | Expected items |
|---|---|
| `n` | Notebook and Pen |
| `NOTE` | Notebook |
| `x` | Empty list (Chapter 8 has no status message for this yet) |
| Clear field and submit | All three products restored |

The event handler prevents normal form navigation and renders the matching products. This chapter uses a JavaScript array, not HTTP or JSON fetching.

## Diagnose and recover

For the deliberate missing-ID failure, make a practice copy of that example folder. Inspect the list element in the HTML and the `document.querySelector("#products")` call. Correct the list element ID in the copy, save it, reload, then confirm Notebook renders and the TypeError has gone. Keep the original example intact so you can repeat the failure exercise.

If a working page appears blank, inspect Console for errors, check the script filename and confirm HTML and JavaScript are in the same folder. See [troubleshooting](../docs/troubleshooting.md).

[Additional examples](additional-excerpts.md) contain the book's incremental DOM listings and observable results.

[← Chapter 7](../chapter-07-collections/README.md) · [Chapter 9 →](../chapter-09-async/README.md)
