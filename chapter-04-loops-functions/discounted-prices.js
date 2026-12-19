const prices = [5, 8, 12];

function discountedPrice(price, discountRate) {
  return price * (1 - discountRate);
}

for (let i = 0; i < prices.length; i++) {
  const result = discountedPrice(prices[i], 0.1);
  console.log("Original: £" + prices[i] + " → Discounted: £" + result);
}
