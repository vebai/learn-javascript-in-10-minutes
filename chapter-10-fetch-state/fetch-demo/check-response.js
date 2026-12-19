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
