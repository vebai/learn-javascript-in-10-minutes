# Chapter 9 — Why JavaScript Doesn't Wait — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 9.1 — The Top-to-Bottom Execution Model

### Example 287

```javascript
console.log("Start");
console.log("Loading products");
console.log("Done");
```

### Output 288

```text
Start
Loading products
Done
```

## 9.2 — Why Browsers Need Asynchronous Behaviour

### Example 289

Illustrative fragment; not a standalone program.

```javascript
// Hypothetical — does not exist
showMessage("Added Notebook to your cart");
waitTwoSeconds();
hideMessage();
```

### Example 290

Illustrative fragment; not a standalone program.

```javascript
showMessage("Added Notebook to your cart");
setTimeout(() => {
  hideMessage();
}, 2000);
```

## 9.3 — Introducing setTimeout()

### Example 291

```javascript
setTimeout(() => {
  console.log("This runs later");
}, 1000);
```

### Example 292

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer finished");
}, 0);

console.log("End");
```

### Output 293

```text
Start
End
Timer finished
```

### Example 294

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Two seconds later");
}, 2000);

console.log("End");
```

### Output 295

```text
Start
End
Two seconds later
```

## 9.4 — The Call Stack and Event Loop

### Example 296

```javascript
function greet() {
  console.log("Hello");
}

function main() {
  greet();
  console.log("Done");
}

main();
```

## 9.5 — Promises and Microtasks

### Example 297

```javascript
Promise.resolve("Loaded").then((value) => {
  console.log(value);
});
```

### Output 298

```text
Loaded
```

### Example 299

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

### Output 300

```text
Start
End
Promise
Timer
```

## 9.6 — Introducing async and await

### Example 301

```javascript
async function loadMessage() {
  const value = await Promise.resolve("Loaded");
  console.log(value);
}
console.log("Before");
loadMessage();
console.log("After");
```

### Output 302

```text
Before
After
Loaded
```

## 9.7 — Investigating Asynchronous Errors

### Example 303

**Intentional error:** Error (unhandled rejection). Use a fresh console or playground.

```javascript
Promise.reject(new Error("Something went wrong")).then((value) => {
  console.log(value);
});
```

### Output 304

```text
Uncaught (in promise) Error: Something went wrong
```

### Example 305

```javascript
async function loadMessage() {
  try {
    const value = await Promise.reject(new Error("Something went wrong"));
    console.log(value);
  } catch (error) {
    console.log("Caught: " + error.message);
  }
}

loadMessage();
```

### Output 306

```text
Caught: Something went wrong
```

## Chapter activities

### Output 307

```text
A
D
C
B
```

### Example 308

```javascript
let message;

setTimeout(() => {
  message = "Loaded";
}, 0);

console.log(message);
```

### Output 309

```text
undefined
```

### Example 310

```javascript
let loadedMessage;

setTimeout(() => {
  loadedMessage = "Loaded";
  console.log(loadedMessage);
}, 0);
```

### Output 311

```text
Loaded
```
