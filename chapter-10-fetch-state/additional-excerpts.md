# Chapter 10 — Fetch Data, Manage State and Finish Product Explorer — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 10.2 — HTTP Requests, Responses and JSON

### Example 312

```json
[
  { "id": 1, "name": "Notebook", "price": 5, "inStock": true },
  { "id": 2, "name": "Pen", "price": 2, "inStock": true },
  { "id": 3, "name": "Ruler", "price": 3, "inStock": false }
]
```

### Example 313

```javascript
const text = '[{"id": 1, "name": "Notebook"}]';
const data = JSON.parse(text);
console.log(data[0].name);
```

### Output 314

```text
Notebook
```

## 10.3 — Preparing the Application Environment

### Example 315

Illustrative fragment; not a standalone program.

```javascript
fetch("/products.json")
```

### Example 316

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

### Example 317

```bash
py -m http.server 8000 --bind 127.0.0.1
```

### Example 318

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
  <p id="status" role="status"></p>
  <ul id="products"></ul>
</body>
</html>
```

### Example 319

```json
[
  { "id": 1, "name": "Notebook", "price": 5, "inStock": true },
  { "id": 2, "name": "Pen", "price": 2, "inStock": true },
  { "id": 3, "name": "Ruler", "price": 3, "inStock": false }
]
```

## 10.4 — Fetching and Checking Data

### Example 320

```javascript
async function loadProducts() {
  const response = await fetch("products.json");
  console.log(response.status);
  const data = await response.json();
  console.log(data);
}

loadProducts();
```

### Output 321

```text
200
[ { id: 1, name: 'Notebook', price: 5, inStock: true }, ... ]
```

### Example 322

```javascript
async function loadProducts() {
  const response = await fetch("products.json");

  if (!response.ok) {
    throw new Error("Failed to load products: " + response.status);
  }

  return response.json();
}

loadProducts()
  .then((data) => console.log(data))
  .catch((error) => console.log(error.message));
```

## 10.5 — Application State

### Example 323

```javascript
const state = {
  products: [],
  query: "",
  loading: false,
  error: ""
};
```

## 10.6 — Rendering and Responding to Events

### Example 324

Run the earlier relevant example first in the same environment: Example 323.

```javascript
const productsList = document.querySelector("#products");
const status = document.querySelector("#status");

function renderProductList(products) {
  productsList.textContent = "";

  products.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = product.name + " — £" + product.price.toFixed(2);
    if (!product.inStock) {
      item.textContent += " (out of stock)";
      item.classList.add("out-of-stock");
    }
    productsList.append(item);
  });
}

function render() {
  const matching = state.products.filter((product) =>
    product.name.toLowerCase().includes(state.query.toLowerCase())
  );

  renderProductList(matching);

  if (state.loading) {
    status.textContent = "Loading...";
  } else if (state.error) {
    status.textContent = state.error;
  } else if (state.products.length === 0) {
    status.textContent = "No products available.";
  } else if (matching.length === 0) {
    status.textContent = "No products match your search.";
  } else {
    status.textContent = "";
  }
}
```

### Example 325

Run the earlier relevant example first in the same environment: Example 323, Example 324.

```javascript
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = input.value;
  render();
});
```

## 10.7 — Loading, Empty, Success and Failure States

### Example 326

Run the earlier relevant example first in the same environment: Example 323, Example 324, Example 325.

```javascript
async function loadProducts() {
  state.loading = true;
  state.error = "";
  render();

  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Failed to load products: " + response.status);
    }

    const data = await response.json();

if (!Array.isArray(data)) {
  throw new Error("Product data is not an array.");
}

if (!data.every((product) =>
  product !== null &&
  typeof product === "object" &&
  typeof product.id === "number" &&
  typeof product.name === "string" &&
  Number.isFinite(product.price) &&
  product.price >= 0 &&
  typeof product.inStock === "boolean"
)) {
  throw new Error("Invalid product record.");
}
    state.products = data;
    state.loading = false;
    render();
  } catch (error) {
    state.loading = false;
    state.error = error.message;
    render();
  }
}
```

### Example 327

Illustrative fragment; not a standalone program.

```javascript
loadProducts();
```

## 10.8 — Final Verification and Using AI Responsibly

### Example 328

Illustrative fragment; not a standalone program.

```javascript
loadProducts();
```

### Example 329

Illustrative fragment; not a standalone program.

```javascript
const response = await fetch("products.json");
const data = await response.json();
state.products = data;
```

### Example 330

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
  <p id="status" role="status"></p>
  <ul id="products"></ul>
</body>
</html>
```

### Example 331

```json
[
  { "id": 1, "name": "Notebook", "price": 5, "inStock": true },
  { "id": 2, "name": "Pen", "price": 2, "inStock": true },
  { "id": 3, "name": "Ruler", "price": 3, "inStock": false }
]
```

### Example 332

```javascript
const state = {
  products: [],
  query: "",
  loading: false,
  error: ""
};

const productsList = document.querySelector("#products");
const status = document.querySelector("#status");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");

function renderProductList(products) {
  productsList.textContent = "";

  products.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = product.name + " — £" + product.price.toFixed(2);
    if (!product.inStock) {
      item.textContent += " (out of stock)";
      item.classList.add("out-of-stock");
    }
    productsList.append(item);
  });
}

function render() {
  const matching = state.products.filter((product) =>
    product.name.toLowerCase().includes(state.query.toLowerCase())
  );

  renderProductList(matching);

  if (state.loading) {
    status.textContent = "Loading...";
  } else if (state.error) {
    status.textContent = state.error;
  } else if (state.products.length === 0) {
    status.textContent = "No products available.";
  } else if (matching.length === 0) {
    status.textContent = "No products match your search.";
  } else {
    status.textContent = "";
  }
}

async function loadProducts() {
  state.loading = true;
  state.error = "";
  render();

  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Failed to load products: " + response.status);
    }

    const data = await response.json();

if (!Array.isArray(data)) {
  throw new Error("Product data is not an array.");
}

if (!data.every((product) =>
  product !== null &&
  typeof product === "object" &&
  typeof product.id === "number" &&
  typeof product.name === "string" &&
  Number.isFinite(product.price) &&
  product.price >= 0 &&
  typeof product.inStock === "boolean"
)) {
  throw new Error("Invalid product record.");
}

    state.products = data;
    state.loading = false;
    render();
  } catch (error) {
    state.loading = false;
    state.error = error.message;
    render();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = input.value;
  render();
});

loadProducts();
```

### Example 333

Illustrative fragment; not a standalone program.

```javascript
const response = await fetch("product.json");
const data = await response.json();
state.products = data;
```

### Output 334

```text
SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```

### Example 335

Illustrative fragment; not a standalone program.

```javascript
const response = await fetch("products.json");
if (!response.ok) {
  throw new Error("Failed to load products: " + response.status);
}
const data = await response.json();
```
