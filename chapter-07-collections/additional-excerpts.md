# Chapter 7 — Transforming Collections — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 7.1 — Processing a Collection

### Example 219

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
}
```

### Output 220

```text
Notebook
Pen
Ruler
```

### Example 221

Run the earlier relevant example first in the same environment: Example 219.

```javascript
for (const product of products) {
  console.log(product.name);
}
```

### Output 222

```text
Notebook
Pen
Ruler
```

## 7.2 — Doing Something with forEach()

### Example 223

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

products.forEach(function(product) {
  console.log(product.name + " — £" + product.price);
});
```

### Output 224

```text
Notebook — £5
Pen — £2
Ruler — £3
```

### Example 225

Run the earlier relevant example first in the same environment: Example 223.

```javascript
products.forEach((product) => {
  console.log(product.name + " — £" + product.price);
});
```

### Output 226

```text
Notebook — £5
Pen — £2
Ruler — £3
```

### Example 227

Run the earlier relevant example first in the same environment: Example 223.

```javascript
const result = products.forEach((product) => console.log(product.name));
console.log(result);
```

### Output 228

```text
Notebook
Pen
Ruler
undefined
```

## 7.3 — Transforming Items with map()

### Example 229

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const labels = products.map((product) => {
  return product.name + " — £" + product.price;
});

console.log(labels);
```

### Output 230

```text
["Notebook — £5", "Pen — £2", "Ruler — £3"]
```

### Example 231

Run the earlier relevant example first in the same environment: Example 229.

```javascript
const conciseLabels = products.map(
  (product) => product.name + " — £" + product.price
);

console.log(conciseLabels);
```

### Output 232

```text
["Notebook — £5", "Pen — £2", "Ruler — £3"]
```

### Example 233

Run the earlier relevant example first in the same environment: Example 229.

```javascript
const loopLabels = [];
for (const product of products) {
  loopLabels.push(product.name + " — £" + product.price);
}
console.log(loopLabels);
```

### Output 234

```text
["Notebook — £5", "Pen — £2", "Ruler — £3"]
```

## 7.4 — Filtering Items with filter()

### Example 235

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const availableProducts = products.filter((product) => product.inStock);

console.log(availableProducts);
```

### Output 236

```text
[{ id: 1, name: "Notebook", price: 5, inStock: true }, { id: 2, name: "Pen", price: 2, inStock: true }]
```

### Example 237

Run the earlier relevant example first in the same environment: Example 235.

```javascript
const cheapProducts = products.filter((product) => product.price < 4);
console.log(cheapProducts);
```

### Output 238

```text
[{ id: 2, name: "Pen", price: 2, inStock: true }, { id: 3, name: "Ruler", price: 3, inStock: false }]
```

### Example 239

Run the earlier relevant example first in the same environment: Example 235.

```javascript
const availableCheapProducts = products.filter(
  (product) => product.inStock && product.price < 4
);
console.log(availableCheapProducts);
```

### Output 240

```text
[{ id: 2, name: "Pen", price: 2, inStock: true }]
```

### Example 241

Run the earlier relevant example first in the same environment: Example 235.

```javascript
const expensiveProducts = products.filter((product) => product.price > 100);
console.log(expensiveProducts);
console.log(expensiveProducts.length);
```

### Output 242

```text
[]
0
```

## 7.5 — Finding One Item with find()

### Example 243

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const product = products.find((product) => product.id === 2);
console.log(product);
```

### Output 244

```text
{ id: 2, name: "Pen", price: 2, inStock: true }
```

### Example 245

Run the earlier relevant example first in the same environment: Example 243.

```javascript
const missingProduct = products.find((product) => product.id === 99);
console.log(missingProduct);
```

### Output 246

```text
undefined
```

### Example 247

**Intentional error:** TypeError. Use a fresh console or playground.

```javascript
const unsafeMissingProduct = products.find(
  (product) => product.id === 99
);

console.log(unsafeMissingProduct.name);
```

### Output 248

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'name')
```

### Example 249

Run the earlier relevant example first in the same environment: Example 243.

```javascript
const resultProduct = products.find((product) => product.id === 99);

if (resultProduct) {
  console.log(resultProduct.name);
} else {
  console.log("Product not found");
}
```

### Output 250

```text
Product not found
```

### Example 251

Run the earlier relevant example first in the same environment: Example 243, Example 249.

```javascript
console.log(resultProduct?.name ?? "Product not found");
```

### Output 252

```text
Product not found
```

## 7.6 — Choosing and Combining Array Methods

### Example 253

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

console.log(products.some((product) => !product.inStock));
console.log(products.every((product) => product.inStock));
```

### Output 254

```text
true
false
```

### Example 255

```javascript
console.log("Notebook".includes("e"));
console.log("Pen".includes("x"));
```

### Output 256

```text
true
false
```

### Example 257

Run the earlier relevant example first in the same environment: Example 253.

```javascript
const availableNames = products
  .filter((product) => product.inStock)
  .map((product) => product.name);

console.log(availableNames);
```

### Output 258

```text
["Notebook", "Pen"]
```

### Example 259

Run the earlier relevant example first in the same environment: Example 253.

```javascript
const sortedProducts = [...products].sort(
  (a, b) => a.price - b.price
);

console.log(sortedProducts.map((product) => product.name));
```

### Output 260

```text
["Pen", "Ruler", "Notebook"]
```

### Example 261

Run the earlier relevant example first in the same environment: Example 253, Example 259.

```javascript
console.log(products.map((product) => product.name));
```

### Output 262

```text
["Notebook", "Pen", "Ruler"]
```

## 7.7 — Optional: Combining Values with reduce()

### Example 263

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

let total = 0;
for (const product of products) {
  total = total + product.price;
}
console.log(total);
```

### Output 264

```text
10
```

### Example 265

Run the earlier relevant example first in the same environment: Example 263.

```javascript
const reducedTotal = products.reduce((accumulator, product) => {
  return accumulator + product.price;
}, 0);

console.log(reducedTotal);
```

### Output 266

```text
10
```

### Example 267

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const labels = products.map((product) => {
  product.name + " — £" + product.price;
});

console.log(labels);
```

### Output 268

```text
[undefined, undefined, undefined]
```

### Example 269

Run the earlier relevant example first in the same environment: Example 267.

```javascript
const fixedLabels = products.map((product) => {
  return product.name + " — £" + product.price;
});

console.log(fixedLabels);
```

### Output 270

```text
["Notebook — £5", "Pen — £2", "Ruler — £3"]
```
