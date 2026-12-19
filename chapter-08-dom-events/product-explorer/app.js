const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const productsList = document.querySelector("#products");
const form = document.querySelector("#search-form");
const input = document.querySelector("#search");

function renderProducts(query) {
  productsList.textContent = "";

  const matching = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  matching.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = product.name + " — £" + product.price.toFixed(2);
    if (!product.inStock) {
      item.classList.add("out-of-stock");
    }
    productsList.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts(input.value);
});
renderProducts("");
