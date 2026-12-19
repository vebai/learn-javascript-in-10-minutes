# Chapter 4 — Repetition and Reusable Logic — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 4.1 — Why Programs Repeat Work

### Example 104

```javascript
console.log(5 * 0.9);
console.log(8 * 0.9);
console.log(12 * 0.9);
```

### Output 105

```text
4.5
7.2
10.8
```

## 4.2 — Understanding the for Loop

### Example 106

Illustrative fragment; not a standalone program.

```javascript
for (initialise; condition; update) {
  // body — the code to repeat
}
```

### Example 107

Illustrative fragment; not a standalone program.

```javascript
i = i + 1;
```

### Example 108

Illustrative fragment; not a standalone program.

```javascript
i = i - 1;
```

### Example 109

```javascript
for (let i = 0; i < 3; i++) {
  console.log("Iteration " + i);
}
```

### Output 110

```text
Iteration 0
Iteration 1
Iteration 2
```

### Example 111

```javascript
const prices = [5, 8, 12];

for (let i = 0; i < prices.length; i++) {
  console.log(prices[i] * 0.9);
}
```

### Output 112

```text
4.5
7.2
10.8
```

## 4.3 — while Loops and Stop Conditions

### Example 113

```javascript
let stock = 3;

while (stock > 0) {
  console.log("Selling one item. Stock remaining: " + (stock - 1));
  stock--;
}
```

### Output 114

```text
Selling one item. Stock remaining: 2
Selling one item. Stock remaining: 1
Selling one item. Stock remaining: 0
```

### Example 115

**Do not run:** intentional infinite loop; read only.

```javascript
let stock = 3;

while (stock > 0) {
  console.log("Selling one item.");
  // stock-- is missing
}
```

## 4.4 — Reusable Behaviour with Functions

### Example 116

```javascript
function discountedPrice(price, discountRate) {
  return price * (1 - discountRate);
}
```

### Example 117

Run the earlier relevant example first in the same environment: Example 116.

```javascript
console.log(discountedPrice(5, 0.1));
console.log(discountedPrice(8, 0.1));
console.log(discountedPrice(12, 0.1));
```

### Output 118

```text
4.5
7.2
10.8
```

### Example 119

Illustrative fragment; not a standalone program.

```javascript
function name(parameters) {
  // body
  return result;
}
```

## 4.5 — Parameters, Arguments and Return Values

### Example 120

```javascript
function discountedPrice(price, discountRate) {   // price and discountRate are parameters
  return price * (1 - discountRate);
}

console.log(discountedPrice(10, 0.2));             // 10 and 0.2 are arguments
```

### Output 121

```text
8
```

### Example 122

```javascript
function showDiscount(price) {
  console.log(price * 0.9);   // prints, but does not return
}

function calculateDiscount(price) {
  return price * 0.9;         // returns, but does not print
}
```

### Example 123

Run the earlier relevant example first in the same environment: Example 122.

```javascript
const finalPrice = calculateDiscount(10) + 2;
console.log(finalPrice);
```

### Output 124

```text
11
```

## 4.6 — Arrow Functions

### Example 125

```javascript
function discountedPrice(price, discountRate) {
  return price * (1 - discountRate);
}

console.log(discountedPrice(10, 0.1));
```

### Output 126

```text
9
```

### Example 127

```javascript
const discountedPrice = (price, discountRate) => {
  return price * (1 - discountRate);
};

console.log(discountedPrice(10, 0.1));
```

### Output 128

```text
9
```

### Example 129

```javascript
const discountedPrice = (price, discountRate) => price * (1 - discountRate);
console.log(discountedPrice(10, 0.1));
```

### Output 130

```text
9
```

## 4.7 — Combining Loops and Functions

### Example 131

```javascript
const prices = [5, 8, 12];

function discountedPrice(price, discountRate) {
  return price * (1 - discountRate);
}

for (let i = 0; i < prices.length; i++) {
  const result = discountedPrice(prices[i], 0.1);
  console.log("Original: £" + prices[i] + " → Discounted: £" + result);
}
```

### Output 132

```text
Original: £5 → Discounted: £4.5
Original: £8 → Discounted: £7.2
Original: £12 → Discounted: £10.8
```

### Example 133

```javascript
const discounted = 4.5;
console.log(discounted.toFixed(2));
```

### Output 134

```text
4.50
```

### Example 135

```javascript
console.log(0.1 + 0.2);
```

### Output 136

```text
0.30000000000000004
```

### Example 137

```javascript
const formatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP"
});

console.log(formatter.format(4.5));
```

### Output 138

```text
£4.50
```

### Example 139

```javascript
function calculateTotal(price, quantity) {
  console.log(price * quantity);
}

const total = calculateTotal(10, 3) + 5;
console.log(total);
```

### Output 140

```text
30
NaN
```

### Example 141

```javascript
function calculateTotal(price, quantity) {
  return price * quantity;
}

const total = calculateTotal(10, 3) + 5;
console.log(total);
```

### Output 142

```text
35
```
