const products = [
  { id: 1, name: "Notebook", price: 5, inStock: true },
  { id: 2, name: "Pen", price: 2, inStock: true },
  { id: 3, name: "Ruler", price: 3, inStock: false }
];

const availableProducts = products.filter((product) => product.inStock);

console.log(availableProducts);
