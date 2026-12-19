const productsList = document.querySelector("#products");

const item = document.createElement("li");
item.textContent = "Ruler — £3 (out of stock)";
item.classList.add("out-of-stock");
productsList.append(item);
