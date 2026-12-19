# Chapter 2 — Values, Variables and Types — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 2.1 — Programs Work with Values

### Example 017

Illustrative fragment; not a standalone program.

```javascript
"Notebook"
5
true
```

## 2.2 — Strings and Numbers

### Example 018

Illustrative fragment; not a standalone program.

```javascript
"Notebook"
"Product Explorer"
"£5"
```

### Example 019

Illustrative fragment; not a standalone program.

```javascript
"Notebook"
'Notebook'
```

### Example 020

Illustrative fragment; not a standalone program.

```javascript
5
12.99
0
-3
```

### Example 021

Illustrative fragment; not a standalone program.

```javascript
"5"
5
```

## 2.3 — Boolean Values

### Example 022

Illustrative fragment; not a standalone program.

```javascript
true
```

### Example 023

Illustrative fragment; not a standalone program.

```javascript
false
```

### Example 024

Illustrative fragment; not a standalone program.

```javascript
true
```

## 2.4 — Variables Give Values Names

### Example 025

```javascript
const productName = "Notebook";
let price = 5;
const inStock = true;
```

### Example 026

```javascript
const productName = "Notebook";
let price = 5;
const inStock = true;

console.log(productName);
console.log(price);
console.log(inStock);
```

### Output 027

```text
Notebook
5
true
```

## 2.5 — Reassignment with const and let

### Example 028

```javascript
const productName = "Notebook";
```

### Example 029

**Intentional error:** TypeError. Use a fresh console or playground.

```javascript
const productName = "Notebook";
productName = "Pen";
```

### Example 030

```javascript
let price = 5;
price = 6;
```

## 2.6 — Understanding Types with typeof

### Example 031

```javascript
console.log(typeof "Notebook");
console.log(typeof 5);
console.log(typeof true);
```

### Output 032

```text
string
number
boolean
```

### Example 033

```javascript
const productName = "Notebook";
const price = 5;
const inStock = true;

console.log(typeof productName);
console.log(typeof price);
console.log(typeof inStock);
```

### Output 034

```text
string
number
boolean
```

## 2.7 — undefined and null

### Example 035

```javascript
let quantity;
console.log(quantity);
```

### Output 036

```text
undefined
```

### Example 037

```javascript
let selectedProduct = null;
```

## 2.8 — Template Literals

### Example 038

```javascript
const productName = "Notebook";
const price = 5;
console.log(`${productName}: £${price}`);
```

### Output 039

```text
Notebook: £5
```

### Example 040

```javascript
const productName = "Notebook";
let price = 5;
const inStock = true;
console.log(`${productName}: £${price}`);
console.log(`In stock: ${inStock}`);
```

### Output 041

```text
Notebook: £5
In stock: true
```

### Example 042

```javascript
const productName = "Notebook";
let price = 5;
const inStock = true;

price = 6;

console.log(`${productName}: £${price}`);
console.log(`In stock: ${inStock}`);
```

### Output 043

```text
Notebook: £6
In stock: true
```

### Output 044

```text
Pen: £2
In stock: false
```

### Example 045

**Intentional error:** TypeError. Use a fresh console or playground.

```javascript
const price = 5;
price = 6;
console.log(price);
```
