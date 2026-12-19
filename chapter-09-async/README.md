# Chapter 9 — Why JavaScript Doesn't Wait

Observe synchronous statements, Promise microtasks and timer callbacks.

## Start here

Open [event-loop.js](event-loop.js), copy the complete listing into a fresh browser playground or DevTools Console and run it. A local Node.js installation can also run this standalone listing:

```bash
node event-loop.js
```

## Verify

Run the event-loop example; the order is Start, End, Promise, Timer. Timers require time to finish. Example 303 deliberately rejects a Promise.

## Additional examples

[All chapter code excerpts and console evidence](additional-excerpts.md). Run listings individually; examples that build on a prior listing are labelled.

[Return to the repository](../README.md)
