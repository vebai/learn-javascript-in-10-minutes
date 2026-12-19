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
