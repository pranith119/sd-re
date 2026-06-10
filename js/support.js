// TravelNest Feedback Form & Accordion FAQ Logic (Validation, heights)

document.addEventListener("DOMContentLoaded", () => {
  initFAQAccordion();
  initFeedbackValidation();
});

// --- 1. FAQ Accordion Toggle System ---
function initFAQAccordion() {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.closest(".accordion-item");
      const content = item.querySelector(".accordion-content");
      const isOpen = item.classList.contains("active");

      // Accordion mode: Close all other open accordion panels first
      document.querySelectorAll(".accordion-item").forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
          otherItem.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
          otherItem.querySelector(".accordion-content").style.maxHeight = null;
        }
      });

      // Toggle current panel state
      if (isOpen) {
        item.classList.remove("active");
        header.setAttribute("aria-expanded", "false");
        content.style.maxHeight = null;
      } else {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        // Measure and apply precise height for CSS transition slide
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// --- 2. Custom Form Validation Logic ---
function initFeedbackValidation() {
  const form = document.getElementById("support-feedback-form");
  const nameInput = document.getElementById("support-name");
  const emailInput = document.getElementById("support-email");
  const messageInput = document.getElementById("support-message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop native submission

    // Clear previous error messages & styles
    resetError(nameInput, nameError);
    resetError(emailInput, emailError);
    resetError(messageInput, messageError);

    let isValid = true;
    let firstInvalidField = null;

    // Validate Name
    const nameVal = nameInput.value.trim();
    if (!nameVal) {
      setError(nameInput, nameError, "Your name is required.");
      isValid = false;
      firstInvalidField = nameInput;
    } else if (nameVal.length < 2) {
      setError(nameInput, nameError, "Name must be at least 2 characters.");
      isValid = false;
      if (!firstInvalidField) firstInvalidField = nameInput;
    }

    // Validate Email
    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal) {
      setError(emailInput, emailError, "Your email address is required.");
      isValid = false;
      if (!firstInvalidField) firstInvalidField = emailInput;
    } else if (!emailPattern.test(emailVal)) {
      setError(emailInput, emailError, "Please enter a valid email address (e.g. name@domain.com).");
      isValid = false;
      if (!firstInvalidField) firstInvalidField = emailInput;
    }

    // Validate Message
    const msgVal = messageInput.value.trim();
    if (!msgVal) {
      setError(messageInput, messageError, "A message description is required.");
      isValid = false;
      if (!firstInvalidField) firstInvalidField = messageInput;
    } else if (msgVal.length < 10) {
      setError(messageInput, messageError, "Your message is too short. Please write at least 10 characters.");
      isValid = false;
      if (!firstInvalidField) firstInvalidField = messageInput;
    }

    // Handle Submission State
    if (!isValid) {
      // Focus on first invalid input element
      if (firstInvalidField) firstInvalidField.focus();
      window.showToast("Please fix the validation errors in the form.", "error");
    } else {
      // Build feedback log object
      const submission = {
        id: Date.now(),
        name: nameVal,
        email: emailVal,
        message: msgVal,
        dateString: new Date().toLocaleDateString()
      };

      // Save to localStorage list
      window.TravelStorage.add("feedback_submissions", submission);

      // Trigger user success toast notification & custom alert modal confirmation
      window.showToast(`Thank you, ${nameVal}! Feedback received successfully.`, "success");
      
      // Reset form controls
      form.reset();
    }
  });

  // Real-time helper: clear error validation styling on input typing
  nameInput.addEventListener("input", () => resetError(nameInput, nameError));
  emailInput.addEventListener("input", () => resetError(emailInput, emailError));
  messageInput.addEventListener("input", () => resetError(messageInput, messageError));

  // Helper functions
  function setError(input, errorSpan, message) {
    input.style.borderColor = "var(--color-error)";
    input.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.15)";
    errorSpan.textContent = message;
    errorSpan.style.display = "flex";
  }

  function resetError(input, errorSpan) {
    input.style.borderColor = "";
    input.style.boxShadow = "";
    errorSpan.textContent = "";
    errorSpan.style.display = "none";
  }
}
