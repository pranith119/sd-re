// TravelNest Home Page Logic (Quote Carousel, Daily Destination, Modal)

document.addEventListener("DOMContentLoaded", () => {
  initQuoteCarousel();
  initDailyDestination();
  initHomeModal();
});

// --- 1. Auto-Rotating Travel Quotes Carousel ---
function initQuoteCarousel() {
  const quotes = [
    {
      text: "The world is a book and those who do not travel read only one page.",
      author: "Augustine of Hippo"
    },
    {
      text: "Travel makes one modest. You see what a tiny place you occupy in the world.",
      author: "Gustave Flaubert"
    },
    {
      text: "To travel is to live. Adventure awaits those who seek it.",
      author: "Hans Christian Andersen"
    },
    {
      text: "Collect moments, not things. The journey is the reward.",
      author: "Traditional Proverb"
    },
    {
      text: "Not all those who wander are lost. They are simply exploring.",
      author: "J.R.R. Tolkien"
    }
  ];

  const carousel = document.getElementById("quote-carousel");
  if (!carousel) return;

  // Render slides
  quotes.forEach((quote, index) => {
    const slide = document.createElement("div");
    slide.className = `carousel-slide${index === 0 ? " active" : ""}`;
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.innerHTML = `
      <p class="carousel-quote">"${quote.text}"</p>
      <span class="carousel-author">— ${quote.author}</span>
    `;
    carousel.appendChild(slide);
  });

  // Rotate slides
  let currentSlide = 0;
  const slides = carousel.querySelectorAll(".carousel-slide");
  
  if (slides.length > 0) {
    setInterval(() => {
      slides[currentSlide].classList.remove("active");
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add("active");
    }, 5000); // Rotate every 5 seconds
  }
}

// --- 2. Destination of the Day (Date-Based Logic) ---
let dailyDestination = null;

function initDailyDestination() {
  const container = document.getElementById("daily-card-container");
  if (!container || !window.destinationsData || window.destinationsData.length === 0) return;

  // Date-based selection logic: consistent destination that changes once daily
  const today = new Date();
  // We combine day of month, month index, and year to get a solid offset number
  const offset = today.getDate() + today.getMonth() + today.getFullYear();
  const index = offset % window.destinationsData.length;
  
  dailyDestination = window.destinationsData[index];

  container.innerHTML = `
    <div class="daily-img-container">
      <img src="${dailyDestination.image}" alt="${dailyDestination.name}, ${dailyDestination.country}">
      <span class="daily-badge">DAILY ESCAPE</span>
    </div>
    <div class="daily-content">
      <span class="meta">${dailyDestination.continent} &bull; ${dailyDestination.type}</span>
      <h3>${dailyDestination.name}, ${dailyDestination.country}</h3>
      <p>${dailyDestination.description.slice(0, 160)}...</p>
      <div>
        <button class="btn btn-primary" id="view-daily-details-btn">View Details</button>
      </div>
    </div>
  `;
}

// --- 3. Modal Functionality for Home Page ---
function initHomeModal() {
  const modal = document.getElementById("destination-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  
  if (!modal || !closeBtn) return;

  // Open modal event delegator
  document.addEventListener("click", (event) => {
    if (event.target && event.target.id === "view-daily-details-btn") {
      if (dailyDestination) {
        populateModal(dailyDestination);
        openModal(modal);
      }
    }
  });

  // Close modal click
  closeBtn.addEventListener("click", () => closeModal(modal));

  // Close modal clicking background overlay
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });

  // Close modal via Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeModal(modal);
    }
  });
}

// Modal helper: Populate fields dynamically
function populateModal(dest) {
  document.getElementById("modal-name").textContent = `${dest.name}, ${dest.country}`;
  document.getElementById("modal-continent").textContent = dest.continent;
  document.getElementById("modal-description").textContent = dest.description;

  // Attractions
  const attractionsList = document.getElementById("modal-attractions-list");
  attractionsList.innerHTML = "";
  dest.attractions.forEach(attraction => {
    const li = document.createElement("li");
    li.textContent = attraction;
    attractionsList.appendChild(li);
  });

  // Costs comparison table
  const tableBody = document.getElementById("modal-cost-table-body");
  tableBody.innerHTML = "";
  dest.costs.table.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${row.item}</strong></td>
      <td>${row.low}</td>
      <td>${row.medium}</td>
      <td>${row.luxury}</td>
    `;
    tableBody.appendChild(tr);
  });
}

function openModal(modal) {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Disable scroll behind
}

function closeModal(modal) {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; // Re-enable scroll
}
