const state = {
  products: [],
  query: "",
  loading: false,
  error: ""
};

const productsList = document.querySelector("#products");
const status = document.querySelector("#status");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");

function renderProductList(products) {
  productsList.textContent = "";

  products.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = product.name + " — £" + product.price.toFixed(2);
    if (!product.inStock) {
      item.textContent += " (out of stock)";
      item.classList.add("out-of-stock");
    }
    productsList.append(item);
  });
}

function render() {
  const matching = state.products.filter((product) =>
    product.name.toLowerCase().includes(state.query.toLowerCase())
  );

  renderProductList(matching);

  if (state.loading) {
    status.textContent = "Loading...";
  } else if (state.error) {
    status.textContent = state.error;
  } else if (state.products.length === 0) {
    status.textContent = "No products available.";
  } else if (matching.length === 0) {
    status.textContent = "No products match your search.";
  } else {
    status.textContent = "";
  }
}

async function loadProducts() {
  state.loading = true;
  state.error = "";
  render();

  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Failed to load products: " + response.status);
    }

    const data = await response.json();

if (!Array.isArray(data)) {
  throw new Error("Product data is not an array.");
}

if (!data.every((product) =>
  product !== null &&
  typeof product === "object" &&
  typeof product.id === "number" &&
  typeof product.name === "string" &&
  Number.isFinite(product.price) &&
  product.price >= 0 &&
  typeof product.inStock === "boolean"
)) {
  throw new Error("Invalid product record.");
}

    state.products = data;
    state.loading = false;
    render();
  } catch (error) {
    state.loading = false;
    state.error = error.message;
    render();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = input.value;
  render();
});

loadProducts();
