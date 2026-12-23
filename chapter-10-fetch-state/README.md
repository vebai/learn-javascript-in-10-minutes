# Chapter 10 — Fetch Data, Manage State and Finish Product Explorer

Fetch JSON, update state, render products and diagnose HTTP or data failures.

[Repository overview](../README.md) · [Getting started](../README.md#getting-started) · [Additional examples](additional-excerpts.md)

## Objective and prerequisites

Use a real browser with files served over HTTP. No framework or cloud account is required. Use a browser playground that supports project assets, or download the repository and run a local HTTP server with Python 3. The files must stay together; unlike Chapter 8, opening a local `file://` URL is not enough.

## Start here

Start with [fetch-demo/](fetch-demo/) for the HTTP examples, then open [product-explorer/](product-explorer/) for the complete Chapter 10 application. The final HTML, JavaScript and JSON are the book listings, with the relative `products.json` URL.

### Browser playground

In PlayCode Classic, copy the chapter's `index.html` and `app.js`, put `products.json` under `public/`, and change the fetch URL in the playground copy to `/products.json`. Other playgrounds may serve assets differently. Open the preview and inspect **Network** in developer tools. Check that the JSON request returns HTTP 200 and the expected array. This playground-specific path adjustment is not a change to the supplied book code.

### Local HTTP server (optional)

**Where to run:** macOS Terminal or Windows PowerShell/Command Prompt, starting at the repository root. Start by serving the whole Chapter 10 directory, so the two examples can be visited without restarting the server.

**macOS (Python 3 installed)**

```bash
# Enter Chapter 10 from the repository root.
cd chapter-10-fetch-state
# Serve the files over HTTP on your own computer only.
python3 -m http.server 8000 --bind 127.0.0.1
```

**Windows PowerShell**

```powershell
# Enter Chapter 10 from the repository root.
cd chapter-10-fetch-state
# Start the local HTTP server using the Python launcher.
py -3 -m http.server 8000 --bind 127.0.0.1
```

In Windows Command Prompt enter only the command lines, not `#` annotations. If already in the chapter folder, skip the directory change. Keep this terminal running until the exercise ends. The loopback address means the server is reachable only on your own workstation.

1. In the browser open [http://127.0.0.1:8000/fetch-demo/](http://127.0.0.1:8000/fetch-demo/) and check Console: expect status 200 and the three product objects.
2. Open [http://127.0.0.1:8000/product-explorer/](http://127.0.0.1:8000/product-explorer/) for the complete application.
3. To practise `check-response.js`, create a separate copy of the demo folder within the served chapter directory and replace that copy's `app.js` with the contents of `check-response.js`. Inspect its JSON request on a valid load and, in the copied folder, a renamed JSON file. Expect HTTP 404 handling. Restore the file afterwards.

If the port is in use, stop the previous lab server or select another unused port and use that port in both browser URLs. Do not use a file URL. Stop the server with **Ctrl+C** in its terminal when finished.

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

## Reproduce failures and verify recovery

Use a practice copy of the final project folder inside the served Chapter 10 directory. Open that copy through its own HTTP URL. Back up its `products.json` in a secure local folder before editing. Keep the working page open; in Network, disable caching while developer tools is open.

1. **Success:** load the project, check HTTP 200, search for `n` and confirm the two matching products. Clear the search and submit to restore all three.
2. **Failed second request:** submit `n` again, temporarily rename the JSON file, then run this in the **browser DevTools Console on that same project page**, not your system terminal:
   
   ```javascript
   // Re-run the application's fetch without refreshing away its current state.
   loadProducts();
   ```
   
   Verify that the status reports HTTP 404 and the previous two matching products remain. A full reload would discard the previously loaded state and is not this test.
3. **Recover:** restore the original JSON filename and call `loadProducts()` again. Expect HTTP 200, the error cleared and matching products rendered. 
4. **Empty and invalid input:** independently replace the copy's JSON with `[]`, malformed JSON, a valid JSON object instead of an array, or an array containing a record with a negative price. Call `loadProducts()` after each edit and compare with the table. Restore the original valid data between scenarios and rerun until the healthy state returns.

For slow-load evidence use DevTools Network throttling and observe `Loading...` while the request is pending. Restore the normal setting afterwards. See [troubleshooting](../docs/troubleshooting.md) if the request or data shape is unexpected. Stop the local HTTP server with Ctrl+C and keep the original example files unchanged.

The in-stock filter, status counter and last-search persistence are independent challenges. Attempt these yourself after the core example works; they are not included in the baseline application. Use the same local HTTP origin to verify persistence across a reload.

## Additional examples

[All chapter code excerpts and console evidence](additional-excerpts.md). Run listings individually; examples that build on a prior listing are labelled.

[← Chapter 9](../chapter-09-async/README.md) · [Return to the repository](../README.md)
