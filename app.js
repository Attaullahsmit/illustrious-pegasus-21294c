"use strict";

// Initialize EmailJS
(function () {
  emailjs.init("XTi4VwS2sIVN3_VTG");
})();

const form = document.getElementById("contact-form");
const statusDiv = document.getElementById("status");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.user_name.value.trim();
    const email = form.user_email.value.trim();
    const message = form.message.value.trim();

    if (name.length < 2 || !validateEmail(email) || message.length < 5) {
      showStatus("Please fill all fields correctly ❌", "error");
      return;
    }

    showStatus("Sending message...", "loading");

    emailjs.sendForm("service_wm4kcwm", "template_01t7zvk", this)
      .then(() => {
        showStatus("Message sent successfully! ✅", "success");
        form.reset();
        setTimeout(() => statusDiv.textContent = "", 5000);
      })
      .catch((err) => {
        console.error(err);
        showStatus("Something went wrong ❌", "error");
      });
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showStatus(message, type) {
  if (!statusDiv) return;

  statusDiv.textContent = message;
  statusDiv.className = "mt-3 fw-bold";

  if (type === "success") statusDiv.classList.add("text-success");
  if (type === "error") statusDiv.classList.add("text-danger");
  if (type === "loading") statusDiv.classList.add("text-primary");
}