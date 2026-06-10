// TravelNest Shared JS (Helper Functions, PWA setup, Navbar, Footer)

// --- 1. Reusable localStorage Wrapper (Used Across All Pages) ---
window.TravelStorage = {
  get: (key, defaultValue = []) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error("Error reading from localStorage:", e);
      return defaultValue;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error("Error writing to localStorage:", e);
      return false;
    }
  },
  add: (key, item) => {
    const list = window.TravelStorage.get(key);
    // For primitive values (e.g. ID numbers in wishlist or visited, email strings)
    const exists = list.some(x => typeof x === 'object' ? x.id === item.id : x === item);
    if (!exists) {
      list.push(item);
      window.TravelStorage.set(key, list);
      return true;
    }
    return false;
  },
  remove: (key, item) => {
    const list = window.TravelStorage.get(key);
    const filtered = list.filter(x => typeof x === 'object' ? x.id !== item.id : x !== item);
    window.TravelStorage.set(key, filtered);
  },
  has: (key, item) => {
    const list = window.TravelStorage.get(key);
    return list.some(x => typeof x === 'object' ? x.id === item.id : x === item);
  }
};

// --- 2. Reusable Toast Notification System ---
window.showToast = (message, type = "success") => {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type} slide-in`;
  
  // Set icons based on type
  let icon = "✓";
  if (type === "error") icon = "✗";
  if (type === "warning") icon = "⚠";
  
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Animate out and remove
  setTimeout(() => {
    toast.classList.replace("slide-in", "slide-out");
    toast.addEventListener("animationend", () => {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    });
  }, 4000);
};

// --- 3. DOM Content Loaded (Runs on Every Page) ---
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Hamburger Toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const body = document.body;

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
      body.classList.toggle("menu-open"); // Prevents scrolling behind overlay
    });

    // Close menu when clicking link
    const links = document.querySelectorAll(".nav-links a");
    links.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
        body.classList.remove("menu-open");
      });
    });

    // Close menu when clicking anywhere else
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
        body.classList.remove("menu-open");
      }
    });
  }

  // Active Menu Link Highlighter
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navAnchorLinks = document.querySelectorAll(".nav-links a");
  navAnchorLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Footer Newsletter Form Submission
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailInput = newsletterForm.querySelector("input[type='email']");
      const emailValue = emailInput.value.trim();

      if (!emailValue) {
        window.showToast("Please enter an email address.", "error");
        return;
      }

      // Simple regex validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailValue)) {
        window.showToast("Please enter a valid email address.", "error");
        return;
      }

      // Store in localStorage
      const success = window.TravelStorage.add("subscribed_emails", emailValue);
      if (success) {
        window.showToast("Thank you for subscribing to TravelNest!", "success");
        emailInput.value = "";
      } else {
        window.showToast("You are already subscribed to our newsletter!", "warning");
      }
    });
  }

  // PWA Service Worker Registration
  registerServiceWorker();
});

// --- 4. Service Worker Registration Helper ---
function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((reg) => {
          console.log("[PWA] Service Worker registered successfully:", reg.scope);
        })
        .catch((err) => {
          console.error("[PWA] Service Worker registration failed:", err);
        });
    });
  }
}
