
const clientName = "Jordan";
const serviceName = "Brand & Visual Design";

const hourlyRate = 65;
const estimatedHours = 12;
const assetLicenseFee = 45;

const expressDelivery = true;
const expressDeliveryFee = 100;

const designCost = hourlyRate * estimatedHours;

const subtotal = designCost + assetLicenseFee;

let deliveryCost = 0;

if (expressDelivery === true) {
    deliveryCost = expressDeliveryFee;
}

const finalEstimate = subtotal + deliveryCost;

console.log("Project Cost Estimator");
console.log("----------------------");

console.log("Client Name:", clientName);
console.log("Service Name:", serviceName);
console.log("Hourly Rate:", hourlyRate);
console.log("Estimated Hours:", estimatedHours);
console.log("Design Cost:", designCost);
console.log("Asset License Fee:", assetLicenseFee);
console.log("Express Delivery:", expressDelivery);
console.log("Delivery Cost:", deliveryCost);
console.log("Subtotal:", subtotal);
console.log("Final Estimate:", finalEstimate);

console.table({
    clientName: clientName,
    serviceName: serviceName,
    designCost: designCost,
    assetLicenseFee: assetLicenseFee,
    deliveryCost: deliveryCost,
    subtotal: subtotal,
    finalEstimate: finalEstimate
});

document.getElementById("clientGreeting").textContent =
    "Hello, " + clientName + "!";

document.getElementById("hoursDetail").textContent =
    estimatedHours + " Hours";

document.getElementById("designCost").textContent =
    "$" + designCost;

document.getElementById("assetCost").textContent =
    "$" + assetLicenseFee;

document.getElementById("deliveryDetail").textContent =
    expressDelivery ? "Express Delivery" : "Standard Delivery";

document.getElementById("deliveryCost").textContent =
    "$" + deliveryCost;

document.getElementById("subtotalAmount").textContent =
    "$" + subtotal;

document.getElementById("finalEstimate").textContent =
    "$" + finalEstimate;
