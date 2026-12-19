# Chapter 6 — Arrays, Objects and References — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 6.1 — From Individual Products to Collections

### Example 173

```javascript
const productName = "Notebook";
const price = 5;
const inStock = true;
```

### Example 174

```javascript
const productNames = ["Notebook", "Pen", "Ruler"];
console.log(productNames);
```

### Output 175

```text
["Notebook", "Pen", "Ruler"]
```

### Example 176

Run the earlier relevant example first in the same environment: Example 174.

```javascript
console.log(productNames[0]);
console.log(productNames[1]);
console.log(productNames[2]);
```

### Output 177

```text
Notebook
Pen
Ruler
```

### Example 178

Run the earlier relevant example first in the same environment: Example 174.

```javascript
console.log(productNames.length);
```

### Output 179

```text
3
```

### Example 180

Run the earlier relevant example first in the same environment: Example 174.

```javascript
console.log(productNames[3]);
```

### Output 181

```text
undefined
```

## 6.2 — Reading and Updating Arrays

### Example 182

```javascript
const productNames = ["Notebook", "Pen", "Ruler"];
productNames[1] = "Pencil";
console.log(productNames);
```

### Output 183

```text
["Notebook", "Pencil", "Ruler"]
```

### Example 184

```javascript
const productNames = ["Notebook", "Pen"];
productNames.push("Ruler");
console.log(productNames);
```

### Output 185

```text
["Notebook", "Pen", "Ruler"]
```

## 6.3 — Objects Represent Related Information

### Example 186

```javascript
const product = {
  id: 1,
  name: "Notebook",
  price: 5,
  inStock: true
};

console.log(product);
```

### Output 187

```text
{ id: 1, name: "Notebook", price: 5, inStock: true }
```

### Example 188

Run the earlier relevant example first in the same environment: Example 186.

```javascript
console.log(product.name);
console.log(product.price);
```

### Output 189

```text
Notebook
5
```

### Example 190

Run the earlier relevant example first in the same environment: Example 186.

```javascript
console.log(product["name"]);
console.log(product["price"]);
```

### Output 191

```text
Notebook
5
```

### Example 192

Run the earlier relevant example first in the same environment: Example 186.

```javascript
const field = "name";
console.log(product[field]);
```

### Output 193

```text
Notebook
```

### Example 194

Run the earlier relevant example first in the same environment: Example 186.

```javascript
product.price = 6;
console.log(product.price);
```

### Output 195

```text
6
```

## 6.4 — Arrays of Objects

### Example 196

```javascript
const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

console.log(products.length);
console.log(products[0].name);
console.log(products[1].price);
console.log(products[2].inStock);
```

### Output 197

```text
3
Notebook
2
false
```

## 6.5 — Primitive Values and Independent Copies

### Example 198

```javascript
let a = 5;
let b = a;
b = 6;

console.log(a);
console.log(b);
```

### Output 199

```text
5
6
```

## 6.6 — Objects and Shared References

### Example 200

```javascript
const productA = { name: "Notebook", price: 5 };
const productB = productA;

productB.price = 6;

console.log(productA.price);
console.log(productB.price);
```

### Output 201

```text
6
6
```

## 6.7 — const and Object Mutation

### Example 202

```javascript
const product = { name: "Notebook", price: 5 };

product.price = 6;
console.log(product.price);

// product = { name: "Pen", price: 2 };   // TypeError
```

### Output 203

```text
6
```

## 6.8 — Spread, Shallow Copies and Destructuring

### Example 204

```javascript
const original = { name: "Notebook", price: 5 };
const copy = { ...original };

copy.price = 6;

console.log(original.price);
console.log(copy.price);
```

### Output 205

```text
5
6
```

### Example 206

```javascript
const original = {
  name: "Notebook",
  price: 5,
  details: { pages: 100 }
};

const copy = { ...original };
copy.details.pages = 200;

console.log(original.details.pages);
console.log(copy.details.pages);
```

### Output 207

```text
200
200
```

### Example 208

```javascript
const product = { name: "Notebook", price: 5, inStock: true };
const { name, price } = product;

console.log(name);
console.log(price);
```

### Output 209

```text
Notebook
5
```

### Example 210

```javascript
const product = { name: "Notebook", price: 5, inStock: true };

const name = product.name;
const price = product.price;

console.log(name);
console.log(price);
```

### Output 211

```text
Notebook
5
```

### Example 212

```javascript
// Shared reference
const productA = { name: "Notebook", price: 5, details: { pages: 100 } };
const productB = productA;
productB.price = 6;
console.log("Shared reference — productA.price: " + productA.price);   // 6
// Shallow copy
const productC = { ...productA };
productC.price = 7;
console.log("Shallow copy — productA.price: " + productA.price);        // 6
console.log("Shallow copy — productC.price: " + productC.price);        // 7
// Shallow copy does not protect nested objects
productC.details.pages = 200;
console.log("Nested — productA.details.pages: " + productA.details.pages);   // 200
console.log("Nested — productC.details.pages: " + productC.details.pages);   // 200
```

### Output 213

```text
Shared reference — productA.price: 6
Shallow copy — productA.price: 6
Shallow copy — productC.price: 7
Nested — productA.details.pages: 200
Nested — productC.details.pages: 200
```

### Example 214

```javascript
const productName = "Notebook";
const price = 5;
const inStock = true;
```

### Example 215

```javascript
const productA = { name: "Notebook", price: 5 };
const productB = productA;

productB.price = 10;

console.log(productA.price);
console.log(productB.price);
```

### Output 216

```text
10
10
```

### Example 217

```javascript
const productA = { name: "Notebook", price: 5 };
const productB = { ...productA };
productB.price = 10;
console.log(productA.price);
console.log(productB.price);
```

### Output 218

```text
5
10
```
