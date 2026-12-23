# Learn JavaScript in 10 Minutes

This is the companion repository for *Learn JavaScript in 10 Minutes: JavaScript for Beginners in 10-Minute Lessons* by **Victor Ebai**. It provides the JavaScript, HTML and JSON examples and chapter guides used in the book.

**Quick navigation:** [Getting started](#getting-started) · [Chapter examples](#find-the-examples) · [Product Explorer](#product-explorer) · [Verification](#verify-your-examples)

![Product Explorer data flow: page load, fetch, JSON response and validation, application state and product rendering, with an error path for failed requests.](docs/images/product-explorer-data-flow.png)

*Product Explorer connects browser events, application state, asynchronous data loading and visible results. Each chapter introduces a capability that contributes to the complete application.*

**The book is fully self-contained.** The repository is optional. Read the book for concepts and reasoning; use these files to run, inspect, modify and verify the examples.

The practical learning cycle is **Understand → Write → Run → Observe → Modify → Verify**.

## What you will build and practise

- Run JavaScript in a browser with no installation.
- Represent product data with variables, arrays and objects.
- Use calculations, comparisons, decisions, loops, functions and closures.
- Transform collections and investigate errors with evidence.
- Develop an interactive Product Explorer using HTML, DOM operations and forms.
- Understand asynchronous behaviour, fetch JSON over HTTP, manage state and recover from failures.

## Before you begin

A desktop browser and internet access are enough for the browser-based examples. No framework, package installation, cloud account or paid service is required for the learning path. Use a separate practice page or playground rather than pasting arbitrary scripts into a page containing personal data.

## Where commands run

| Exercise | Recommended environment |
|---|---|
| Quick Start and Chapters 1–7, 9 | Browser playground/Console in a separate practice context; optional local Node.js for standalone listings |
| Chapter 8 | Browser rendering the local HTML and linked JavaScript or a multi-file playground |
| Chapter 10 | Browser using an HTTP-backed playground or local loopback HTTP server serving HTML, JS and JSON |
| Automated tests | Local terminal from the repository root (Node.js 22 or 24) |

For terminal examples, start at the repository root; skip a directory-change command if you are already there. Lines beginning with `#` explain commands; in Windows Command Prompt type only the actual command lines. Use a practice page and don't bypass browser console paste protection. Downloaded ZIP folders may have a `-main` suffix; use the actual extracted path.

## Getting started

**Option 1 — Browser first.** Open [LiveCodes](https://livecodes.io/?template=javascript) or [PlayCode Classic](https://playcode.io/playgrounds). Copy the relevant JavaScript listing into the JavaScript editor, run it and inspect its console. Run each independent example in a fresh context to avoid conflicting variable declarations.

Start with [Quick Start](quick-start/README.md). For Chapters 8 and 10 use HTML and JavaScript files, rather than a console-only playground. Chapter 10 also needs an HTTP-served JSON file.

**Option 2 — Download the files.** On GitHub choose **Code → Download ZIP**, or, if Git is installed:

```bash
# Clone the exact book examples to your workstation.
git clone https://github.com/vebai/learn-javascript-in-10-minutes.git
# Enter the repository root.
cd learn-javascript-in-10-minutes
```

Local Node.js is optional for running standalone JavaScript and the repository tests. For local Chapter 10 practice, Python 3 can serve the three project files without additional dependencies. See the [Chapter 10 guide](chapter-10-fetch-state/README.md).

## Find the examples

| Reading section | Core example | Instructions |
|---|---|---|
| Quick Start — Run JavaScript Now | [`hello.js`](quick-start/hello.js) | [Guide](quick-start/README.md) |
| Chapter 1 — Meet JavaScript and Understand the Browser | [`product-summary.js`](chapter-01-browser/product-summary.js) | [Guide](chapter-01-browser/README.md) |
| Chapter 2 — Values, Variables and Types | [`product-summary.js`](chapter-02-values-types/product-summary.js) | [Guide](chapter-02-values-types/README.md) |
| Chapter 3 — Calculations, Comparisons and Decisions | [`price-validation.js`](chapter-03-decisions/price-validation.js) | [Guide](chapter-03-decisions/README.md) |
| Chapter 4 — Repetition and Reusable Logic | [`discounted-prices.js`](chapter-04-loops-functions/discounted-prices.js) | [Guide](chapter-04-loops-functions/README.md) |
| Chapter 5 — Scope, Closures and Debugging | [`id-generator.js`](chapter-05-scope-closures/id-generator.js) | [Guide](chapter-05-scope-closures/README.md) |
| Chapter 6 — Arrays, Objects and References | [`products.js`](chapter-06-arrays-objects/products.js) | [Guide](chapter-06-arrays-objects/README.md) |
| Chapter 7 — Transforming Collections | [`available-products.js`](chapter-07-collections/available-products.js) | [Guide](chapter-07-collections/README.md) |
| Chapter 8 — Make a Web Page Interactive | [`product-explorer/index.html`](chapter-08-dom-events/product-explorer/index.html) | [Guide](chapter-08-dom-events/README.md) |
| Chapter 9 — Why JavaScript Doesn't Wait | [`event-loop.js`](chapter-09-async/event-loop.js) | [Guide](chapter-09-async/README.md) |
| Chapter 10 — Fetch Data, Manage State and Finish Product Explorer | [`product-explorer/index.html`](chapter-10-fetch-state/product-explorer/index.html) | [Guide](chapter-10-fetch-state/README.md) |

Each chapter includes `additional-excerpts.md` with the book's formatted code listings and console output in reading order. Independent examples remain separate; some fragments intentionally depend on prior code or show a failure. Do not execute the output blocks as code. The runnable project files retain the book's source lines rather than replacing them with a framework implementation.

## Product Explorer

- [Chapter 8 — Interactive local product collection](chapter-08-dom-events/product-explorer/)
- [Chapter 10 — Complete HTTP-backed application](chapter-10-fetch-state/product-explorer/)
- [Chapter 10 — Setup, failure investigation and verification](chapter-10-fetch-state/README.md)

The Chapter 10 baseline includes case-insensitive search, price formatting, stock styling, loading/success/empty/error states and retention of loaded data after a failed subsequent request. It does not implement the independent stretch challenges for you.

## Repository structure

```text
learn-javascript-in-10-minutes/
├── quick-start/
├── chapter-01-browser/
├── chapter-02-values-types/
├── chapter-03-decisions/
├── chapter-04-loops-functions/
├── chapter-05-scope-closures/
├── chapter-06-arrays-objects/
├── chapter-07-collections/
├── chapter-08-dom-events/
├── chapter-09-async/
├── chapter-10-fetch-state/
├── docs/images/                Learning diagram
├── tests/                      Automated checks
├── .github/workflows/          Continuous verification
├── README.md
└── LICENSE
```

## Verify your examples

See [validation evidence](docs/validation.md) for the scope and limitations of observed checks.

[![Example checks](https://github.com/vebai/learn-javascript-in-10-minutes/actions/workflows/test.yml/badge.svg)](https://github.com/vebai/learn-javascript-in-10-minutes/actions/workflows/test.yml)

Optional: install Node.js 22 or 24, then run from the repository root:

```bash
# Run the offline Node.js checks for language examples and Product Explorer.
node --test tests/*.test.cjs
```

The tests use only Node's standard library. They check selected language examples, expected errors, timers, JSON data and the final application against a temporary loopback HTTP server with simulated DOM elements. They do not change the examples or require a cloud account. The separate [real browser workflow](.github/workflows/browser-checks.yml) exercises the examples in Chromium and Firefox using optional Playwright tooling. The standard Node.js tests do not require Playwright and are not a substitute for real browser checks. Follow the chapter guides for actual form interaction, CSS and developer tools exercises.

## Troubleshooting

Use [the troubleshooting guide](docs/troubleshooting.md) to distinguish language errors, missing HTML elements, HTTP errors, invalid JSON and expected empty searches. The Chapter 10 guide includes step-by-step instructions to reproduce a failure and verify recovery without changing the original example.

## Continue learning

*Learn Programming in 10 Minutes* introduces the shared concepts behind programming languages and is an optional companion to this book. For practice with a different language, see [Learn Python in 10 Minutes — Second Edition](https://github.com/vebai/learn-python-in-10-minutes).

## Licence

The example code and repository guides are available under the [MIT License](LICENSE). The book's text, cover art and learning illustration are © 2026 Victor Ebai and are not included in the code licence. Use the book for the full explanations and learning activities.
