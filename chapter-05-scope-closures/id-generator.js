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
