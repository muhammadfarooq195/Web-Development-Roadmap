const servicesData = [
  {
    id: 1,
    title: "Landing Page Design",
    category: "Frontend",
    price: 350,
    description: "Responsive semantic HTML and modern CSS landing page."
  },
  {
    id: 2,
    title: "Next.js Web App",
    category: "Frontend",
    price: 1200,
    description: "Multi-page React and Next.js application with clean components."
  },
  {
    id: 3,
    title: "Technical SEO Audit",
    category: "Marketing",
    price: 250,
    description: "Metadata, semantic structure, and search visibility check."
  },
  {
    id: 4,
    title: "UI Design System",
    category: "Frontend",
    price: 600,
    description: "Reusable tokens, buttons, cards, and accessible form states."
  },
  {
    id: 5,
    title: "Speed Optimization",
    category: "Performance",
    price: 300,
    description: "Asset cleanup and Core Web Vitals performance tuning."
  }
];

const filterBar = document.querySelector("#filter-bar");
const servicesGrid = document.querySelector("#services-grid");
const visibleCount = document.querySelector("#visible-count");

const formWrapper = document.querySelector("#form-wrapper");
const contactForm = document.querySelector("#contact-form");
const confirmationBox = document.querySelector("#confirmation-box");
const confirmationSummary = document.querySelector("#confirmation-summary");
const resetFormBtn = document.querySelector("#reset-form-btn");

const nameInput = document.querySelector("#client-name");
const emailInput = document.querySelector("#client-email");
const serviceSelect = document.querySelector("#service-select");
const messageInput = document.querySelector("#client-message");

const errorName = document.querySelector("#error-name");
const errorEmail = document.querySelector("#error-email");
const errorService = document.querySelector("#error-service");
const errorMessage = document.querySelector("#error-message");

const formatPrice = amount => "$" + amount.toFixed(2);

function filterServices(list, category) {
  if (category === "All") {
    return list;
  }
  return list.filter(service => service.category === category);
}

function renderServices(category) {
  const filtered = filterServices(servicesData, category);
  visibleCount.textContent = filtered.length + " / " + servicesData.length;

  servicesGrid.innerHTML = filtered.map(service => {
    return (
      '<article class="card service-card">' +
        '<div>' +
          '<span class="service-cat">' + service.category + '</span>' +
          '<h3 class="service-title">' + service.title + '</h3>' +
          '<p class="service-desc">' + service.description + '</p>' +
        '</div>' +
        '<div class="service-price">' + formatPrice(service.price) + '</div>' +
      '</article>'
    );
  }).join("");
}

filterBar.addEventListener("click", event => {
  const clickedButton = event.target.closest(".filter-btn");
  if (!clickedButton) {
    return;
  }

  const allButtons = filterBar.querySelectorAll(".filter-btn");
  for (const btn of allButtons) {
    btn.classList.remove("active");
  }
  clickedButton.classList.add("active");

  const chosenCategory = clickedButton.dataset.category;
  renderServices(chosenCategory);
});

function setFieldError(inputElement, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    inputElement.classList.add("input-invalid");
  } else {
    inputElement.classList.remove("input-invalid");
  }
}

function validateForm() {
  let isFormValid = true;

  const cleanName = nameInput.value.trim();
  const cleanEmail = emailInput.value.trim();
  const chosenService = serviceSelect.value;
  const cleanMessage = messageInput.value.trim();

  if (cleanName.length < 3) {
    setFieldError(nameInput, errorName, "Please enter at least 3 characters.");
    isFormValid = false;
  } else {
    setFieldError(nameInput, errorName, "");
  }

  if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
    setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
    isFormValid = false;
  } else {
    setFieldError(emailInput, errorEmail, "");
  }

  if (chosenService === "") {
    setFieldError(serviceSelect, errorService, "Please select a service.");
    isFormValid = false;
  } else {
    setFieldError(serviceSelect, errorService, "");
  }

  if (cleanMessage.length < 10) {
    setFieldError(messageInput, errorMessage, "Please write at least 10 characters.");
    isFormValid = false;
  } else {
    setFieldError(messageInput, errorMessage, "");
  }

  return isFormValid;
}

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  confirmationSummary.textContent =
    "Thank you, " +
    nameInput.value.trim() +
    "! Your inquiry for " +
    serviceSelect.value +
    " has been received. We will reply to " +
    emailInput.value.trim() +
    " shortly.";

  formWrapper.classList.add("hidden");
  confirmationBox.classList.remove("hidden");
});

resetFormBtn.addEventListener("click", () => {
  contactForm.reset();
  setFieldError(nameInput, errorName, "");
  setFieldError(emailInput, errorEmail, "");
  setFieldError(serviceSelect, errorService, "");
  setFieldError(messageInput, errorMessage, "");

  confirmationBox.classList.add("hidden");
  formWrapper.classList.remove("hidden");
});

renderServices("All");
