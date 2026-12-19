# Chapter 8 — Make a Web Page Interactive — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 8.2 — Understanding the DOM

### Example 271

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <label for="search">Search products</label>
  <input id="search" type="text" placeholder="Search products">
  <ul id="products"></ul>
</body>
</html>
```

## 8.3 — Connecting and Loading JavaScript

### Example 272

Illustrative fragment; not a standalone program.

```html
<script defer src="app.js"></script>
```

### Example 273

Illustrative fragment; not a standalone program.

```html
<script type="module" src="app.js"></script>
```

### Example 274

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
</body>
</html>
```

### Example 275

```javascript
const title = document.querySelector("#title");
console.log(title.textContent);
```

### Output 276

```text
Product Explorer
```

## 8.4 — Finding and Changing Elements

### Example 277

Run the earlier relevant example first in the same environment: Example 275.

```javascript
const title = document.querySelector("#title");
title.textContent = "Welcome to Product Explorer";
```

## 8.5 — Creating and Removing Product Elements

### Example 278

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <ul id="products"></ul>
</body>
</html>
```

```javascript
const productsList = document.querySelector("#products");
const item = document.createElement("li");
item.textContent = "Notebook — £5";
productsList.append(item);
```

### Example 279

Run the earlier relevant example first in the same environment: Example 278.

```javascript
item.remove();
```

## 8.6 — Styling with Classes

### Example 280

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <style>
    .out-of-stock {
      color: grey;
      text-decoration: line-through;
    }
  </style>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <ul id="products"></ul>
</body>
</html>
```

```javascript
const productsList = document.querySelector("#products");

const item = document.createElement("li");
item.textContent = "Ruler — £3 (out of stock)";
item.classList.add("out-of-stock");
productsList.append(item);
```

## 8.7 — Responding to Events and Forms

### Example 281

Illustrative fragment; not a standalone program.

```javascript
element.addEventListener("eventName", handlerFunction);
```

### Example 282

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <form id="search-form">
    <label for="search">Search products</label>
    <input id="search" type="text" placeholder="Search products">
    <button type="submit">Search</button>
  </form>
  <p id="result"></p>
</body>
</html>
```

```javascript
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = input.value;
  result.textContent = "You searched for: " + query;
});
```

## 8.8 — Rendering Products and Diagnosing DOM Failures

### Example 283

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <style>
    .out-of-stock {
      color: grey;
      text-decoration: line-through;
    }
  </style>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <form id="search-form">
    <label for="search">Search products</label>
    <input id="search" type="text" placeholder="Search products">
    <button type="submit">Search</button>
  </form>
  <ul id="products"></ul>
</body>
</html>
```

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const productsList = document.querySelector("#products");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");

function renderProducts(query) {
  productsList.textContent = "";

  const matching = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  matching.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = product.name + " — £" + product.price.toFixed(2);
    if (!product.inStock) {
      item.classList.add("out-of-stock");
    }
    productsList.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts(input.value);
});
renderProducts("");
```

### Example 284

**Intentional error:** TypeError. Use a fresh console or playground.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Product Explorer</title>
  <script defer src="app.js"></script>
</head>
<body>
  <h1 id="title">Product Explorer</h1>
  <ul class="products"></ul>
</body>
</html>
```

```javascript
const productsList = document.querySelector("#products");
const item = document.createElement("li");
item.textContent = "Notebook — £5";
productsList.append(item);
```

### Output 285

```text
Uncaught TypeError: Cannot read properties of null (reading 'append')
```

### Example 286

Run the earlier relevant example first in the same environment: Example 284.

```html
<ul id="products"></ul>
```

```javascript
const productsList = document.querySelector("#products");
const item = document.createElement("li");
item.textContent = "Notebook — £5";
productsList.append(item);
```
