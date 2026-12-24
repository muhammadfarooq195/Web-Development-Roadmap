export const formatPrice = amount => `$${amount.toFixed(2)}`;

export function filterServices(list, category) {
  if (category === "All") {
    return [...list];
  }
  return list.filter(({ category: itemCategory }) => itemCategory === category);
}

export function validateInquiryFields({ name, email, service, message }) {
  const errors = {};

  if (name.trim().length < 3) {
    errors.name = "Please enter at least 3 characters.";
  }

  if (!email.trim().includes("@") || !email.trim().includes(".")) {
    errors.email = "Please enter a valid email address.";
  }

  if (service === "") {
    errors.service = "Please select a service.";
  }

  if (message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
