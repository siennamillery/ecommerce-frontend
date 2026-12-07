const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 499 }
];
function renderProducts(container) {
  container.innerHTML = products.map(p =>
    `<div class="card"><h3>${p.name}</h3><p>$${p.price}</p></div>`
  ).join("");
}
