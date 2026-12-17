const servicesCatalog = [
  { id: 1, title: "Landing Page Design", category: "Frontend", price: 350 },
  { id: 2, title: "Next.js Web App", category: "Frontend", price: 1200 },
  { id: 3, title: "Technical SEO Audit", category: "Marketing", price: 250 },
  { id: 4, title: "UI Design System", category: "Frontend", price: 600 },
  { id: 5, title: "Speed Optimization", category: "Performance", price: 300 }
];

const formatPrice = (amount, currency = "$") => {
  const safeAmount = typeof amount === "number" && amount >= 0 ? amount : 0;
  return currency + safeAmount.toFixed(2);
};

function filterServicesByCategory(list, selectedCategory) {
  if (!selectedCategory || selectedCategory === "All") {
    return list;
  }
  return list.filter(service => service.category === selectedCategory);
}

const calculateTotalWithCallback = (list, discountCallback) => {
  const rawTotal = list.reduce((sum, item) => sum + item.price, 0);
  return discountCallback(rawTotal);
};

const applyVipDiscount = total => total * 0.85;

function validateContactDetails(contact) {
  const cleanName = contact.name ? contact.name.trim() : "";
  const cleanEmail = contact.email ? contact.email.trim() : "";
  const cleanMessage = contact.message ? contact.message.trim() : "";

  if (cleanName.length < 3) {
    return { isValid: false, feedback: "Error: Client name must be at least 3 characters." };
  }

  if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
    return { isValid: false, feedback: "Error: Please provide a valid email address." };
  }

  if (cleanMessage.length < 10) {
    return { isValid: false, feedback: "Error: Project message must be at least 10 characters." };
  }

  return {
    isValid: true,
    feedback: "Valid Inquiry: Ready to send for " + cleanName + " (" + cleanEmail + ")."
  };
}

const targetCategory = "Frontend";
const matchedServices = filterServicesByCategory(servicesCatalog, targetCategory);
const rawBundleTotal = matchedServices.reduce((sum, item) => sum + item.price, 0);
const vipBundleTotal = calculateTotalWithCallback(matchedServices, applyVipDiscount);

const formattedLines = matchedServices.map((item, index) => {
  return (index + 1) + ". " + item.title + " [" + item.category + "] — " + formatPrice(item.price);
});

const validSubmission = {
  name: "Hamza Tariq",
  email: "hamza@client.com",
  message: "We need a responsive Next.js portal for our company."
};

const invalidSubmission = {
  name: "Ali",
  email: "aliclient.com",
  message: "Hi"
};

const checkA = validateContactDetails(validSubmission);
const checkB = validateContactDetails(invalidSubmission);

console.table(matchedServices);
console.log("Validation A:", checkA);
console.log("Validation B:", checkB);

document.getElementById("active-category").textContent = targetCategory;
document.getElementById("total-services").textContent = servicesCatalog.length;
document.getElementById("filtered-count").textContent = matchedServices.length;
document.getElementById("filtered-total").textContent = formatPrice(rawBundleTotal);
document.getElementById("discounted-total").textContent = formatPrice(vipBundleTotal);
document.getElementById("service-output").textContent = formattedLines.join("\n");
document.getElementById("valid-contact-result").textContent = checkA.feedback;
document.getElementById("invalid-contact-result").textContent = checkB.feedback;
