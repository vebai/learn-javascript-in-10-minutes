async function loadProducts() {
  const response = await fetch("products.json");
  console.log(response.status);
  const data = await response.json();
  console.log(data);
}

loadProducts();
