
/*
  Maria Travellers — Contact and Booking Form

  Replace WHATSAPP_NUMBER with your agency's real number.
  Pakistan example: 923001234567
  Do not include +, spaces, or dashes.
*/

"use strict";

const WHATSAPP_NUMBER = "923001234567";

const form = document.getElementById("travelForm");
const statusMessage = document.getElementById("formStatus");

const departureInput = document.getElementById("departure");
const returnInput = document.getElementById("returnDate");

/* Form fields */

const fields = {
  fullName: document.getElementById("fullName"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  destination: document.getElementById("destination"),
  departure: departureInput,
  returnDate: returnInput,
  travellers: document.getElementById("travellers")
};

/* Error messages */

const errors = {
  fullName: document.getElementById("fullNameError"),
  email: document.getElementById("emailError"),
  phone: document.getElementById("phoneError"),
  destination: document.getElementById("destinationError"),
  departure: document.getElementById("departureError"),
  returnDate: document.getElementById("returnDateError"),
  travellers: document.getElementById("travellersError")
};

/* Get today's date in YYYY-MM-DD format */

function localDateString(date = new Date()) {

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/* Prevent selecting dates in the past */

function setDateLimits() {

  const today = localDateString();

  departureInput.min = today;

  returnInput.min = departureInput.value || today;
}

/* Show validation error */

function showError(fieldName, message) {

  errors[fieldName].textContent = message;

  fields[fieldName].classList.toggle(
    "invalid",
    Boolean(message)
  );

  fields[fieldName].setAttribute(
    "aria-invalid",
    message ? "true" : "false"
  );
}

/* Validate individual fields */

function validateField(fieldName) {

  const value = fields[fieldName].value.trim();

  let message = "";

  switch (fieldName) {

    case "fullName":

      if (value.length < 2) {
        message = "Please enter your full name.";
      }

      else if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) {
        message = "Use letters and normal name punctuation only.";
      }

      break;

    case "email":

      if (!value) {
        message = "Please enter your email address.";
      }

      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = "Please enter a valid email address.";
      }

      break;

    case "phone": {

      const digits = value.replace(/\D/g, "");

      if (!value) {
        message = "Please enter your phone number.";
      }

      else if (digits.length < 7 || digits.length > 15) {
        message = "Enter a phone number with 7–15 digits.";
      }

      break;
    }

    case "destination":

      if (value.length < 2) {
        message = "Please enter your destination.";
      }

      break;

    case "departure":

      if (!value) {
        message = "Please choose a departure date.";
      }

      else if (value < localDateString()) {
        message = "Departure cannot be in the past.";
      }

      break;

    case "returnDate":

      if (!value) {
        message = "Please choose a return date.";
      }

      else if (
        departureInput.value &&
        value < departureInput.value
      ) {
        message = "Return date must be on or after departure.";
      }

      else if (value < localDateString()) {
        message = "Return date cannot be in the past.";
      }

      break;

    case "travellers":

      if (!value) {
        message = "Please select the number of travellers.";
      }

      break;

  }

  showError(fieldName, message);

  return !message;
}

/* Validate all fields */

function validateForm() {

  setDateLimits();

  return Object.keys(fields)
    .map(validateField)
    .every(Boolean);
}

/* Validate fields while user types */

Object.keys(fields).forEach((fieldName) => {

  fields[fieldName].addEventListener(
    "blur",
    () => validateField(fieldName)
  );

  fields[fieldName].addEventListener(
    "input",
    () => {

      if (errors[fieldName].textContent) {
        validateField(fieldName);
      }

      statusMessage.textContent = "";
    }
  );

  fields[fieldName].addEventListener(
    "change",
    () => {

      if (errors[fieldName].textContent) {
        validateField(fieldName);
      }

      statusMessage.textContent = "";
    }
  );

});

/* Update return date when departure changes */

departureInput.addEventListener("change", () => {

  setDateLimits();

  if (
    returnInput.value &&
    returnInput.value < departureInput.value
  ) {

    returnInput.value = "";

    showError(
      "returnDate",
      "Please select a return date after departure."
    );

  } else {

    showError("returnDate", "");

  }

});

/* Submit travel request */

form.addEventListener("submit", (event) => {

  event.preventDefault();

  statusMessage.textContent = "";

  /* Check form validation */

  if (!validateForm()) {

    const firstInvalid = form.querySelector(".invalid");

    if (firstInvalid) {
      firstInvalid.focus();
    }

    statusMessage.textContent =
      "Please check the highlighted fields and try again.";

    statusMessage.style.color = "var(--error)";

    return;
  }

  /* Prepare WhatsApp message */

  const message = [

    "Hello Maria Travellers! I'd like to request a travel booking.",

    "",

    `Name: ${fields.fullName.value.trim()}`,

    `Email: ${fields.email.value.trim()}`,

    `Phone: ${fields.phone.value.trim()}`,

    `Destination: ${fields.destination.value.trim()}`,

    `Departure: ${fields.departure.value}`,

    `Return: ${fields.returnDate.value}`,

    `Travellers: ${fields.travellers.value}`,

    `Additional details: ${
      document.getElementById("message").value.trim() || "None"
    }`

  ].join("\n");

  /* Check agency WhatsApp number */

  if (!/^\d{7,15}$/.test(WHATSAPP_NUMBER)) {

    statusMessage.textContent =
      "Please configure the agency WhatsApp number in contact.js.";

    statusMessage.style.color = "var(--error)";

    return;
  }

  /* Create WhatsApp link */

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  /* Open WhatsApp with booking details */

  window.open(
    whatsappUrl,
    "_blank",
    "noopener,noreferrer"
  );

  statusMessage.textContent =
    "Your request is ready in WhatsApp. Please press Send there to contact our team.";

  statusMessage.style.color = "var(--green)";

});

/* Automatically update footer year */

document.getElementById("year").textContent =
  new Date().getFullYear();

/* Initialize date restrictions */

setDateLimits();
