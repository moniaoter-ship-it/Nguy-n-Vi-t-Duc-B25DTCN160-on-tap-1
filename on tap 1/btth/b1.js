let products = [
  { id: 1, name: "Cam", price: 20000 },
  { id: 2, name: "Xoài", price: 30000 },
  { id: 3, name: "Táo", price: 40000 }
];

let html = "";

products.forEach(function(item) {
  html += `
    <tr>
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.price}</td>
    </tr>
  `;
});

document.getElementById("product-list").innerHTML = html;