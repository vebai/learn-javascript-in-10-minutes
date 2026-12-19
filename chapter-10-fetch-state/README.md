# Chapter 10 — Fetch Data, Manage State and Finish Product Explorer

Fetch JSON, update state, render products and diagnose HTTP or data failures.

## Start here

Start with [fetch-demo/](fetch-demo/) for the HTTP examples, then open [product-explorer/](product-explorer/) for the complete Chapter 10 application. The final HTML, JavaScript and JSON are the book listings, with the relative `products.json` URL.

### Browser playground

In PlayCode Classic, create `index.html` and `app.js`, place `products.json` in `public/`, and change the fetch URL to `/products.json`. Other playgrounds may serve assets differently. Follow the playground configuration and inspect Network in DevTools.

### Local HTTP server (optional)

From this chapter directory:

```bash
cd product-explorer
# macOS (Python 3 installed)
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows use `py -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000 in your browser. Keep the terminal running; stop it with Ctrl+C when done. Do not open Chapter 10 using a file URL.

To try the response-checking example, copy `fetch-demo/check-response.js` over the demo `app.js` (make a copy of the demo first).

## Verify

Serve the final project and compare all scenarios in the verification matrix below. Keep the page open for the failed-second-fetch exercise.

| Scenario | Expected evidence |
|---|---|
| Load valid JSON | Three product items; Ruler marked out of stock |
| Search `n` | Notebook and Pen |
| Search `NOTE` | Notebook |
| Search `x` | No products match your search. |
| Replace JSON with `[]` | No products available. |
| Rename JSON temporarily | Failed to load products: 404 |
| Fail a second fetch after successful load | Prior matching products remain alongside error |
| Restore JSON and call `loadProducts()` | Error clears; products render again |
| Malformed JSON | Parsing error displayed |
| JSON object instead of array | Product data is not an array. |
| Invalid record or negative price | Invalid product record. |

For the controlled failure exercises use the local server, disable browser caching, keep the page open and call `loadProducts()` in DevTools after changing the file. Back up and restore your JSON file. Do not leave the working project broken.

The in-stock filter, status counter and last-search persistence are independent challenges. Attempt these yourself after the core example works; they are not included in the baseline application. Use the same local HTTP origin to verify persistence across a reload.

## Additional examples

[All chapter code excerpts and console evidence](additional-excerpts.md). Run listings individually; examples that build on a prior listing are labelled.

[Return to the repository](../README.md)
