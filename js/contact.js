// ========================================
// Project Atlas - Contact Page JavaScript
// CCT360 Project 2
// ========================================


// ----------------------------------------
// 1. Dark Mode Toggle
// ----------------------------------------

const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark themes
if (themeBtn) {

  themeBtn.addEventListener("click", () => {

    const root = document.documentElement;

    const goDark =
      root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute(
      "data-bs-theme",
      goDark ? "dark" : "light"
    );

    themeBtn.textContent =
      goDark ? "Light mode" : "Dark mode";

    themeBtn.setAttribute("aria-pressed", String(goDark));

  });

}


// ----------------------------------------
// 2. Select Contact Form Elements
// ----------------------------------------

const contactForm = document.querySelector("#contactForm");

const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email");
const topic = document.querySelector("#topic");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

const charCount = document.querySelector("#charCount");
const formStatus = document.querySelector("#formStatus");


// ----------------------------------------
// 3. Live Character Counter
// ----------------------------------------

// Update the character count as the user types
if (message && charCount) {

  message.addEventListener("input", () => {

    const currentLength = message.value.length;

    charCount.textContent =
      `${currentLength} / 500 characters`;

  });

}


// ----------------------------------------
// 4. Contact Form Validation
// ----------------------------------------

// Check whether the required fields are valid
function validateForm() {

  if (!firstName.value.trim()) {
    return false;
  }

  if (!lastName.value.trim()) {
    return false;
  }

  if (!email.validity.valid) {
    return false;
  }

  if (!topic.value) {
    return false;
  }

  if (!message.value.trim()) {
    return false;
  }

  if (message.value.length > 500) {
    return false;
  }

  if (!consent.checked) {
    return false;
  }

  return true;

}


// ----------------------------------------
// 5. Form Submission
// ----------------------------------------

// Validate the form and display a confirmation
if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!validateForm()) {

      formStatus.textContent =
        "Please complete all required fields and agree to the consent checkbox.";

      formStatus.classList.remove("text-success");
      formStatus.classList.add("text-danger");

      return;

    }

    formStatus.textContent =
      "Your form has been completed successfully. This is a demonstration form; no message has been sent.";

    formStatus.classList.remove("text-danger");
    formStatus.classList.add("text-success");

    contactForm.reset();

    charCount.textContent = "0 / 500 characters";

  });

}


// ========================================
// 6. Navbar Saved Counter
// ========================================

// Display saved project count in the navbar
function updateNavbarSavedCount() {

  const savedCount = document.querySelector("#savedCount");

  if (!savedCount) {
    return;
  }

  let savedProjects = [];

  try {
    savedProjects =
      JSON.parse(localStorage.getItem("savedProjects")) || [];

    if (!Array.isArray(savedProjects)) {
      savedProjects = [];
    }

  } catch (error) {
    savedProjects = [];
  }

  savedCount.textContent = savedProjects.length;
}

// Initialize navbar saved counter
updateNavbarSavedCount();