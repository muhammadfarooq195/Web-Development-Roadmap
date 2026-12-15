const shippingForm = document.getElementById("shipping-form");
const validationBanner = document.getElementById("validation-banner");

function calculateEstimate() {
  const rawName = document.getElementById("customer-name").value.trim();
  const weight = Number(document.getElementById("package-weight").value);
  const speed = document.getElementById("delivery-speed").value;
  const promoCode = document.getElementById("promo-code").value.trim().toUpperCase();

  if (!rawName || weight <= 0 || Number.isNaN(weight)) {
    validationBanner.textContent = "Please enter a valid customer name and a package weight greater than 0 kg.";
    validationBanner.hidden = false;
    return;
  }

  validationBanner.hidden = true;

  let baseCharge = 0;
  let tierLabel = "";

  if (weight <= 5) {
    baseCharge = 12;
    tierLabel = "Light Parcel (Up to 5 kg)";
  } else if (weight <= 15) {
    baseCharge = 25;
    tierLabel = "Mid-Weight Parcel (6–15 kg)";
  } else {
    baseCharge = 40;
    tierLabel = "Heavy Freight (Over 15 kg)";
  }

  let speedCharge = 0;

  switch (speed) {
    case "standard":
      speedCharge = 0;
      break;
    case "express":
      speedCharge = 15;
      break;
    case "overnight":
      speedCharge = 30;
      break;
    default:
      speedCharge = 0;
  }

  const subtotal = baseCharge + speedCharge;

  const hasValidPromo = promoCode === "SAVE15";
  const qualifiesBulkDiscount = subtotal >= 50;

  let discountRate = 0;
  let discountReason = "No Discount Applied";

  if (hasValidPromo && qualifiesBulkDiscount) {
    discountRate = 0.20;
    discountReason = "Promo SAVE15 + Bulk Bonus (20% Off)";
  } else if (hasValidPromo || qualifiesBulkDiscount) {
    discountRate = 0.15;
    discountReason = hasValidPromo ? "Promo SAVE15 (15% Off)" : "High-Value Order (15% Off)";
  }

  const discountAmount = subtotal * discountRate;
  const finalTotal = subtotal - discountAmount;

  const hasDiscount = discountAmount > 0;
  const badgeText = hasDiscount ? "Discount Applied" : "Standard Rate";

  document.getElementById("customer-label").textContent = "QUOTE FOR " + rawName.toUpperCase();
  document.getElementById("tier-name").textContent = tierLabel;
  document.getElementById("base-charge").textContent = "$" + baseCharge.toFixed(2);
  document.getElementById("speed-charge").textContent = "$" + speedCharge.toFixed(2);
  document.getElementById("subtotal-charge").textContent = "$" + subtotal.toFixed(2);
  document.getElementById("discount-reason").textContent = discountReason;
  document.getElementById("discount-amount").textContent = "-$" + discountAmount.toFixed(2);
  document.getElementById("final-payable").textContent = "$" + finalTotal.toFixed(2);

  const badgeEl = document.getElementById("discount-badge");
  badgeEl.textContent = badgeText;
  badgeEl.className = hasDiscount ? "status-badge" : "status-badge standard";

  console.table({
    customer: rawName,
    weight,
    tierLabel,
    speed,
    subtotal,
    discountRate,
    finalTotal
  });
}

shippingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  calculateEstimate();
});

calculateEstimate();
