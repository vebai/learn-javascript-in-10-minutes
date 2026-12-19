# Chapter 5 — Scope, Closures and Debugging — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 5.1 — Variables Have a Scope

### Example 143

**Intentional error:** ReferenceError. Use a fresh console or playground.

```javascript
function showPrice() {
  const price = 5;
  console.log(price);
}

showPrice();
console.log(price);
```

### Output 144

```text
5
Uncaught ReferenceError: price is not defined
```

## 5.2 — Global, Function and Block Scope

### Example 145

```javascript
const appName = "Product Explorer";

function showAppName() {
  console.log(appName);
}

showAppName();
console.log(appName);
```

### Output 146

```text
Product Explorer
Product Explorer
```

### Example 147

```javascript
function calculateTotal() {
  const deliveryFee = 2;
  console.log(deliveryFee);
}
calculateTotal();
// console.log(deliveryFee);  // ReferenceError
```

### Example 148

```javascript
if (true) {
  const discount = 0.1;
  console.log(discount);
}

// console.log(discount);  // ReferenceError
```

### Example 149

```javascript
const appName = "Product Explorer";   // global

function showDetails() {
  const price = 5;                    // function scope

  if (price > 0) {
    const message = "In stock";       // block scope
    console.log(appName);             // ✓ reads global
    console.log(price);               // ✓ reads function scope
    console.log(message);             // ✓ reads block scope
  }

  console.log(appName);               // ✓ reads global
  console.log(price);                 // ✓ reads function scope
  // console.log(message);            // ✗ ReferenceError — message is block-scoped
}

showDetails();
```

### Output 150

```text
Product Explorer
5
In stock
Product Explorer
5
```

## 5.3 — Understanding ReferenceError

### Example 151

**Intentional error:** ReferenceError. Use a fresh console or playground.

```javascript
function showPrice() {
  const price = 5;
}
showPrice();
console.log(price);
```

### Output 152

```text
Uncaught ReferenceError: price is not defined
```

### Example 153

```javascript
// Fix 1: declare at the top level
const price = 5;

function showPrice() {
  console.log(price);
}

showPrice();
console.log(price);
```

### Output and example 154

```text
5
5
```

```javascript
// Fix 2: keep access inside the function
function showPrice() {
  const price = 5;
  console.log(price);
}

showPrice();
```

### Output 155

```text
5
```

## 5.5 — Using Browser Breakpoints

### Example 156

```javascript
function calculateTotal(price, quantity) {
  const total = price * quantity;
  console.log(total);   // set a breakpoint here
  return total;
}

calculateTotal(5, 3);
```

## 5.6 — What Is a Closure?

### Example 157

```javascript
function makeGreeter(name) {
  return function() {
    console.log("Hello, " + name);
  };
}

const greetAlice = makeGreeter("Alice");
greetAlice();
```

### Output 158

```text
Hello, Alice
```

### Example 159

```javascript
function makeCounter() {
  let count = 0;

  return function() {
    count = count + 1;
    return count;
  };
}

const next = makeCounter();
console.log(next());
console.log(next());
console.log(next());
```

### Output 160

```text
1
2
3
```

### Example 161

Run the earlier relevant example first in the same environment: Example 159.

```javascript
const nextA = makeCounter();
const nextB = makeCounter();

console.log(nextA());   // 1
console.log(nextA());   // 2
console.log(nextB());   // 1
```

### Output 162

```text
1
2
1
```

## 5.7 — A Practical ID Generator

### Example 163

```javascript
function makeIdGenerator() {
  let current = 0;

  return function() {
    current = current + 1;
    return current;
  };
}

const nextId = makeIdGenerator();

console.log(nextId());   // 1
console.log(nextId());   // 2
console.log(nextId());   // 3
```

### Output 164

```text
1
2
3
```

### Example 165

Run the earlier relevant example first in the same environment: Example 163.

```javascript
const nextIdForScopeDemo = makeIdGenerator();
console.log(nextIdForScopeDemo());   // 1
console.log(nextIdForScopeDemo());   // 2
// console.log(current);            // ReferenceError — current is not in scope
```

### Output 166

```text
1
2
```

### Example 167

```javascript
function makeIdGenerator() {
  let current = 0;

  return function() {
    current = current + 1;
    return current;
  };
}

const productIds = makeIdGenerator();
const orderIds = makeIdGenerator();

console.log("Product: " + productIds());
console.log("Product: " + productIds());
console.log("Order: " + orderIds());
console.log("Product: " + productIds());
console.log("Order: " + orderIds());
```

### Output 168

```text
Product: 1
Product: 2
Order: 1
Product: 3
Order: 2
```

### Example 169

**Intentional error:** ReferenceError. Use a fresh console or playground.

```javascript
function calculateDiscount(price) {
  const discountRate = 0.1;
  return price * (1 - discountRate);
}
console.log(calculateDiscount(80));
console.log(discountRate);
```

### Output 170

```text
72
Uncaught ReferenceError: discountRate is not defined
```

### Example 171

```javascript
const discountRate = 0.1;
function calculateDiscount(price) {
  return price * (1 - discountRate);
}
console.log(calculateDiscount(80));
console.log(discountRate);
```

### Output 172

```text
72
0.1
```
