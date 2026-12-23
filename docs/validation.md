# Validation evidence

[Repository overview](../README.md) · [Run the checks](../README.md#verify-your-examples)

## Documentation refresh — 23 December 2026

The companion source files, automated tests, workflows, fixtures and book excerpts were retained unchanged.

| Check | Result |
|---|---|
| Node.js v24.24.0 — `node --test tests/*.test.cjs` | PASS — 145 tests, no failures or skips, including deliberate language errors and HTTP-backed Product Explorer with simulated DOM elements |
| Published source baseline [`c967000`](https://github.com/vebai/learn-javascript-in-10-minutes/commit/c9670005aa5d9ed362d4b733fc11e27ff10c24f6) | Existing GitHub Actions Example checks and Real browser checks workflows completed successfully. |
| Relative documentation links and Bash command syntax | PASS (static checks) |
| Documented loopback HTTP server (`python3 -m http.server 8000 --bind 127.0.0.1`) | PASS; both fetch-demo and Product Explorer HTML routes returned HTTP 200 and the respective JSON files contained three records. |
| Fresh real-browser execution locally | NOT RUN in this environment; the existing successful Chromium/Firefox workflow is separate evidence. |

The standard local Node.js tests exercise selected examples and application logic; they do not themselves prove browser rendering, styling or developer-tools interactions. The optional browser workflow provides real-engine checks. Follow the chapter verification steps for your own browser or playground.
