const storeName = "NexaTech Store";

const orderCatalog = [
  { id: 101, name: "Mechanical Keyboard", price: 85, qty: 2, inStock: true },
  { id: 102, name: "Wireless Ergonomic Mouse", price: 45, qty: 0, inStock: false },
  { id: 103, name: "4K IPS Monitor 27-inch", price: 320, qty: 1, inStock: true },
  { id: 104, name: "USB-C Docking Hub", price: 65, qty: 3, inStock: true },
  { id: 105, name: "Noise-Canceling Headset", price: 140, qty: 1, inStock: false }
];

const firstCatalogItem = orderCatalog[0];

const validOrders = orderCatalog.filter(item => item.inStock === true && item.qty > 0);

const mappedLines = validOrders.map((item, index) => {
  const lineTotal = item.price * item.qty;
  return (index + 1) + ". " + item.name + " (" + item.qty + " x $" + item.price + ") = $" + lineTotal.toFixed(2);
});

const featuredProduct = validOrders.find(item => item.price >= 150);

const grossRevenue = validOrders.reduce((sum, item) => sum + (item.price * item.qty), 0);

const totalUnits = validOrders.reduce((count, item) => count + item.qty, 0);


let loopReportText = "=== " + storeName.toUpperCase() + " ===\n";
loopReportText += "Catalog Size : " + orderCatalog.length + " items\n";
loopReportText += "Valid Orders : " + validOrders.length + " items\n";
loopReportText += "-----------------------------\n";

for (const order of validOrders) {
  const subtotal = order.price * order.qty;
  loopReportText += "• [ID #" + order.id + "] " + order.name + ": $" + subtotal.toFixed(2) + "\n";
}

loopReportText += "-----------------------------\n";
loopReportText += "Total Units  : " + totalUnits + "\n";
loopReportText += "Grand Total  : $" + grossRevenue.toFixed(2);

console.table(validOrders);
console.log(loopReportText);

document.getElementById("valid-orders").textContent = validOrders.length + " / " + orderCatalog.length;
document.getElementById("total-units").textContent = totalUnits;
document.getElementById("first-item").textContent = firstCatalogItem.name + " ($" + firstCatalogItem.price + ")";
document.getElementById("gross-revenue").textContent = "$" + grossRevenue.toFixed(2);
document.getElementById("featured-item").textContent = featuredProduct
  ? featuredProduct.name + " — $" + featuredProduct.price.toFixed(2)
  : "No premium item found";
document.getElementById("mapped-list").textContent = mappedLines.join("\n");
document.getElementById("loop-report").textContent = loopReportText;
