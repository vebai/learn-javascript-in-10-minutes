# Chapter 3 — Calculations, Comparisons and Decisions — Additional excerpts

Code and console evidence in reading order. Each example is separate unless indicated; use a fresh playground or console context for independent examples. Output blocks show expected or observed results, not code to execute. Read the corresponding chapter for explanations.

## 3.1 — Turning Values into Results

### Example 046

```javascript
const price = 5;
const quantity = 3;

console.log(price * quantity);
```

### Output 047

```text
15
```

### Example 048

```javascript
console.log(5 + 2 * 3);
console.log((5 + 2) * 3);
```

### Output 049

```text
11
21
```

## 3.2 — When Plus Means Addition or Joining Text

### Example 050

```javascript
console.log(5 + 2);
```

### Output 051

```text
7
```

### Example 052

```javascript
console.log("5" + 2);
```

### Output 053

```text
52
```

### Example 054

```javascript
const basePrice = "5";
const deliveryFee = 2;

console.log(basePrice + deliveryFee);
```

### Output 055

```text
52
```

## 3.3 — Understanding Automatic Type Conversion

### Example 056

```javascript
console.log("5" - 2);
```

### Output 057

```text
3
```

## 3.4 — Converting Values Deliberately

### Example 058

```javascript
console.log(Number("15"));
```

### Output 059

```text
15
```

### Example 060

```javascript
console.log(Number("abc"));
```

### Output 061

```text
NaN
```

### Example 062

```javascript
console.log(Number.isNaN(Number("abc")));
```

### Output 063

```text
true
```

### Example 064

```javascript
const input = "  15  ";
const trimmed = input.trim();

console.log(trimmed);
```

### Output 065

```text
15
```

### Example 066

```javascript
console.log(Number.isFinite(15));
console.log(Number.isFinite(Infinity));
```

### Output 067

```text
true
false
```

## 3.5 — Comparing Values

### Example 068

```javascript
console.log(5 === 5);
console.log(5 === "5");
```

### Output 069

```text
true
false
```

### Example 070

```javascript
console.log(5 !== 3);
```

### Output 071

```text
true
```

### Example 072

```javascript
console.log(5 == "5");
```

### Output 073

```text
true
```

## 3.6 — Making Decisions with if and else

### Example 074

Illustrative fragment; not a standalone program.

```javascript
if (condition) {
  // code to run when condition is true
}
```

### Example 075

```javascript
const price = 80;

if (price >= 50) {
  console.log("Discount applies");
}
```

### Example 076

```javascript
const price = 30;

if (price >= 50) {
  console.log("Discount applies");
}
```

### Example 077

```javascript
const price = 30;

if (price >= 50) {
  console.log("Discount applies");
} else {
  console.log("No discount");
}
```

### Output 078

```text
No discount
```

### Example 079

```javascript
const price = 30;

if (price >= 50) {
  console.log("Discount applies");
} else if (price >= 25) {
  console.log("Small discount applies");
} else {
  console.log("No discount");
}
```

### Output 080

```text
Small discount applies
```

### Example 081

```javascript
const price = 80;
const discountRate = 0.1;

if (price >= 50) {
  const discount = price * discountRate;
  const finalPrice = price - discount;
  console.log(`Final price: £${finalPrice}`);
} else {
  console.log(`Final price: £${price}`);
}
```

### Output 082

```text
Final price: £72
```

## 3.7 — Understanding Truthy and Falsy Values

### Example 083

Illustrative fragment; not a standalone program.

```javascript
false
0
```

### Example 084

Illustrative fragment; not a standalone program.

```javascript
null
undefined
NaN
```

### Example 085

```javascript
if ("Notebook") {
  console.log("This string is truthy");
}
```

### Example 086

```javascript
if ("") {
  console.log("This will not be displayed");
}
```

### Example 087

```javascript
const productName = "Notebook";

if (productName) {
  console.log("Product name is set");
}
```

### Example 088

```javascript
const productName = "Notebook";

if (productName !== "") {
  console.log("Product name is set");
}
```

### Example 089

```javascript
const price = 0;

if (price) {
  console.log("Price is set");
} else {
  console.log("Price is zero or missing");
}
```

### Output 090

```text
Price is zero or missing
```

### Example 091

```javascript
const price = 0;

if (price !== undefined) {
  console.log("Price is set");
}
```

## 3.8 — Combining Conditions

### Example 092

```javascript
const inStock = true;
const price = 80;

if (inStock && price >= 50) {
  console.log("Promotion applies");
}
```

### Example 093

```javascript
const isMember = false;
const hasCoupon = true;

if (isMember || hasCoupon) {
  console.log("Discount available");
}
```

### Example 094

```javascript
const inStock = false;

if (!inStock) {
  console.log("Out of stock");
}
```

### Example 095

```javascript
const inStock = true;
const price = 80;
const isMember = true;

if (inStock && price >= 50 && isMember) {
  console.log("Premium promotion applies");
}
```

### Example 096

```javascript
const enteredPrice = "15";
const trimmed = enteredPrice.trim();

if (trimmed === "") {
  console.log("Please enter a price.");
} else {
  const price = Number(trimmed);

  if (!Number.isFinite(price) || price < 0) {
    console.log("Please enter a valid price.");
  } else if (price >= 50) {
    console.log(`Price: £${price}. Discount applies.`);
  } else {
    console.log(`Price: £${price}. No discount.`);
  }
}
```

### Output 097

```text
Price: £15. No discount.
```

### Output 098

```text
Price: £80. Discount applies.
```

### Output 099

```text
Please enter a valid price.
```

### Output 100

```text
Please enter a price.
```

### Output 101

```text
Please enter a valid price.
```

### Output 102

```text
Please enter a valid price.
```

### Example 103

```javascript
const basePrice = "5";
const deliveryFee = 2;

console.log(basePrice + deliveryFee);
```
