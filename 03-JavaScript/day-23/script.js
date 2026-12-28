import { servicesCatalog } from "./data/services.js";

const STORAGE_KEY = "barakode_selected_services_v1";
const VALID_IDS = servicesCatalog.map(service => service.id);

const servicesGrid = document.querySelector("#services-grid");
const catalogCount = document.querySelector("#catalog-count");
const selectedList = document.querySelector("#selected-list");
const selectedCount = document.querySelector("#selected-count");
const emptySelectionMsg = document.querySelector("#empty-selection-msg");
const totalPriceEl = document.querySelector("#total-price");
const storageStatus = document.querySelector("#storage-status");

const recoveryBanner = document.querySelector("#recovery-banner");
const alertTitle = document.querySelector("#alert-title");
const alertMessage = document.querySelector("#alert-message");
const dismissBannerBtn = document.querySelector("#dismiss-banner-btn");

const corruptStorageBtn = document.querySelector("#corrupt-storage-btn");
const clearStorageBtn = document.querySelector("#clear-storage-btn");

let selectedIds = [];

const formatPrice = amount => `$${amount.toFixed(2)}`;

function showBanner(title, message) {
  alertTitle.textContent = title;
  alertMessage.textContent = message;
  recoveryBanner.classList.remove("hidden");
}

function hideBanner() {
  recoveryBanner.classList.add("hidden");
}

function validateStoredIds(parsedData) {
  if (!Array.isArray(parsedData)) {
    throw new Error("Stored data format was not a valid list.");
  }

  const cleanIds = [];

  for (const item of parsedData) {
    if (typeof item !== "string" || !VALID_IDS.includes(item)) {
      throw new Error(`Invalid or unknown service ID found: "${String(item)}".`);
    }

    if (!cleanIds.includes(item)) {
      cleanIds.push(item);
    }
  }

  return cleanIds;
}

function loadSelectedServices() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if (rawData === null) {
      storageStatus.textContent = "Ready (No saved data yet)";
      return [];
    }

    const parsedData = JSON.parse(rawData);
    const validatedIds = validateStoredIds(parsedData);

    storageStatus.textContent = "Loaded from localStorage";
    return validatedIds;
  } catch (error) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (removeError) {
      storageStatus.textContent = "Storage blocked by browser";
    }

    storageStatus.textContent = "Recovered from corrupted data";
    showBanner(
      "Malformed Storage Data Recovered",
      `Reason: ${error.message} Corrupted entry was safely cleared.`
    );
    return [];
  }
}

function saveSelectedServices(ids) {
  try {
    const serialized = JSON.stringify(ids);
    localStorage.setItem(STORAGE_KEY, serialized);
    storageStatus.textContent = `Saved (${serialized.length} chars in localStorage)`;
  } catch (error) {
    if (error.name === "QuotaExceededError") {
      storageStatus.textContent = "Storage quota exceeded";
      showBanner(
        "Browser Storage Limit Reached",
        "Your browser localStorage quota (5MB) is full. Changes could not be saved."
      );
      return;
    }

    storageStatus.textContent = "Storage unavailable";
    showBanner(
      "Storage Write Error",
      "Could not save selection because browser storage is blocked or unavailable."
    );
  }
}

function renderCatalog() {
  catalogCount.textContent = `${servicesCatalog.length} Services`;

  servicesGrid.innerHTML = servicesCatalog
    .map(service => {
      const { id, title, category, duration, price, description } = service;
      const isSelected = selectedIds.includes(id);

      return `
        <article class="service-card ${isSelected ? "is-selected" : ""}">
          <div>
            <div class="card-meta">
              <span class="card-category">${category}</span>
              <span class="card-duration">${duration}</span>
            </div>
            <h3 class="card-title">${title}</h3>
            <p class="card-desc">${description}</p>
          </div>
          <div class="card-bottom">
            <span class="card-price">${formatPrice(price)}</span>
            <button
              type="button"
              class="btn-select ${isSelected ? "selected" : ""}"
              data-service-id="${id}"
            >
              ${isSelected ? "Remove" : "Select Service"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSummary() {
  const chosenServices = servicesCatalog.filter(service => selectedIds.includes(service.id));
  const totalAmount = chosenServices.reduce((sum, item) => sum + item.price, 0);

  selectedCount.textContent = `${chosenServices.length} Selected`;
  totalPriceEl.textContent = formatPrice(totalAmount);

  if (chosenServices.length === 0) {
    emptySelectionMsg.classList.remove("hidden");
    selectedList.innerHTML = "";
    return;
  }

  emptySelectionMsg.classList.add("hidden");
  selectedList.innerHTML = chosenServices
    .map(({ id, title, price }) => `
      <li class="selected-item">
        <div class="selected-item-info">
          <strong>${title}</strong>
          <span>${formatPrice(price)}</span>
        </div>
        <button type="button" class="btn-remove-mini" data-remove-id="${id}">Remove</button>
      </li>
    `)
    .join("");
}

function renderApp() {
  renderCatalog();
  renderSummary();
}

function toggleService(serviceId) {
  if (!VALID_IDS.includes(serviceId)) {
    showBanner("Invalid Input Blocked", "Attempted to select an unrecognized service ID.");
    return;
  }

  if (selectedIds.includes(serviceId)) {
    selectedIds = selectedIds.filter(id => id !== serviceId);
  } else {
    selectedIds = [...selectedIds, serviceId];
  }

  saveSelectedServices(selectedIds);
  renderApp();
}

servicesGrid.addEventListener("click", event => {
  const btn = event.target.closest("[data-service-id]");
  if (!btn) {
    return;
  }

  const { serviceId } = btn.dataset;
  toggleService(serviceId);
});

selectedList.addEventListener("click", event => {
  const removeBtn = event.target.closest("[data-remove-id]");
  if (!removeBtn) {
    return;
  }

  const { removeId } = removeBtn.dataset;
  toggleService(removeId);
});

corruptStorageBtn.addEventListener("click", () => {
  try {
    localStorage.setItem(STORAGE_KEY, '{"broken_json": [1, 2, INVALID}');
  } catch (error) {
    storageStatus.textContent = "Storage blocked";
  }

  selectedIds = loadSelectedServices();
  renderApp();
});

clearStorageBtn.addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    storageStatus.textContent = "Storage blocked";
  }

  selectedIds = [];
  hideBanner();
  storageStatus.textContent = "Cleared localStorage";
  renderApp();
});

dismissBannerBtn.addEventListener("click", hideBanner);

selectedIds = loadSelectedServices();
renderApp();
