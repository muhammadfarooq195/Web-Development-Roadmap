import { servicesData } from "./data/services.js";
import { formatPrice, filterServices, validateInquiryFields } from "./utils/helpers.js";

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

const allServices = [...servicesData];

function renderServices(category) {
  const filtered = filterServices(allServices, category);
  visibleCount.textContent = `${filtered.length} / ${allServices.length}`;

  servicesGrid.innerHTML = filtered
    .map(service => {
      const { title, category: itemCategory, price, description, meta } = service;
      const deliveryTag = meta?.delivery ?? "Standard Delivery";

      return `
        <article class="card service-card">
          <div>
            <div class="service-meta-row">
              <span class="service-cat">${itemCategory}</span>
              <span class="service-delivery">${deliveryTag}</span>
            </div>
            <h3 class="service-title">${title}</h3>
            <p class="service-desc">${description}</p>
          </div>
          <div class="service-price">${formatPrice(price)}</div>
        </article>
      `;
    })
    .join("");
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

  const { category } = clickedButton.dataset;
  renderServices(category);
});

function setFieldError(inputElement, errorElement, message = "") {
  errorElement.textContent = message;
  if (message) {
    inputElement.classList.add("input-invalid");
  } else {
    inputElement.classList.remove("input-invalid");
  }
}

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const formValues = {
    name: nameInput.value,
    email: emailInput.value,
    service: serviceSelect.value,
    message: messageInput.value
  };

  const { isValid, errors } = validateInquiryFields(formValues);

  setFieldError(nameInput, errorName, errors.name);
  setFieldError(emailInput, errorEmail, errors.email);
  setFieldError(serviceSelect, errorService, errors.service);
  setFieldError(messageInput, errorMessage, errors.message);

  if (!isValid) {
    return;
  }

  const { name, email, service } = formValues;
  confirmationSummary.textContent = `Thank you, ${name.trim()}! Your inquiry for ${service} has been received. We will reply to ${email.trim()} shortly.`;

  formWrapper.classList.add("hidden");
  confirmationBox.classList.remove("hidden");
});

resetFormBtn.addEventListener("click", () => {
  contactForm.reset();
  setFieldError(nameInput, errorName);
  setFieldError(emailInput, errorEmail);
  setFieldError(serviceSelect, errorService);
  setFieldError(messageInput, errorMessage);

  confirmationBox.classList.add("hidden");
  formWrapper.classList.remove("hidden");
});

renderServices("All");