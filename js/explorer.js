// TravelNest Destination Explorer Logic (Grid Render, Search, Modal)

document.addEventListener("DOMContentLoaded", () => {
  initExplorer();
});

function initExplorer() {
  const gridContainer = document.getElementById("destinations-grid-container");
  const searchInput = document.getElementById("search-input");
  const continentSelect = document.getElementById("continent-select");
  const vibeSelect = document.getElementById("vibe-select");
  const budgetSelect = document.getElementById("budget-select");
  
  const modal = document.getElementById("destination-modal");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!gridContainer) return;

  // --- 1. Render Destination Cards ---
  function renderDestinations(list) {
    gridContainer.innerHTML = "";

    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div class="no-results">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <h3>No Destinations Found</h3>
          <p>We couldn't find any places matching your criteria. Try adjusting your filters or search query.</p>
        </div>
      `;
      return;
    }

    list.forEach(dest => {
      const card = document.createElement("div");
      card.className = "card dest-card";
      card.setAttribute("data-id", dest.id);
      card.setAttribute("tabindex", "0"); // Accessibility keyboard navigation
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${dest.name}, ${dest.country}`);

      // Generate dollar-sign indicators
      const budgetIcons = "$".repeat(dest.budgetLevel === "low" ? 1 : dest.budgetLevel === "medium" ? 2 : 3);

      card.innerHTML = `
        <div class="dest-img-container">
          <img src="${dest.image}" alt="${dest.name}, ${dest.country}" loading="lazy">
          <span class="dest-continent-tag">${dest.continent}</span>
        </div>
        <div class="dest-card-content">
          <div class="dest-card-header">
            <h3>${dest.name}</h3>
            <p>📍 ${dest.country}</p>
          </div>
          <div class="dest-card-footer">
            <span class="dest-type-tag">${dest.type}</span>
            <span class="dest-price-indicator" aria-label="Budget class: ${dest.budgetLevel}">${budgetIcons} <span>(${dest.budgetLevel})</span></span>
          </div>
        </div>
      `;
      
      // Accessibility trigger card on Enter key
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showDestinationDetails(dest.id);
        }
      });

      gridContainer.appendChild(card);
    });
  }

  // --- 2. Live Combined Filtering Logic ---
  function filterDestinations() {
    const query = searchInput.value.toLowerCase().trim();
    const continentVal = continentSelect.value;
    const vibeVal = vibeSelect.value;
    const budgetVal = budgetSelect.value;

    const filtered = window.destinationsData.filter(dest => {
      const matchesSearch = dest.name.toLowerCase().includes(query) || 
                            dest.country.toLowerCase().includes(query);
      const matchesContinent = continentVal === "all" || dest.continent === continentVal;
      const matchesVibe = vibeVal === "all" || dest.type === vibeVal;
      const matchesBudget = budgetVal === "all" || dest.budgetLevel === budgetVal;

      return matchesSearch && matchesContinent && matchesVibe && matchesBudget;
    });

    renderDestinations(filtered);
  }

  // Bind input event listeners
  searchInput.addEventListener("input", filterDestinations);
  continentSelect.addEventListener("change", filterDestinations);
  vibeSelect.addEventListener("change", filterDestinations);
  budgetSelect.addEventListener("change", filterDestinations);

  // --- 3. Grid Card Clicks delegator ---
  gridContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".dest-card");
    if (card) {
      const destId = parseInt(card.getAttribute("data-id"));
      showDestinationDetails(destId);
    }
  });

  // --- 4. Load Specific Destination Details in Modal ---
  function showDestinationDetails(destId) {
    const dest = window.destinationsData.find(d => d.id === destId);
    if (!dest) return;

    // Populate elements
    document.getElementById("modal-name").textContent = `${dest.name}, ${dest.country}`;
    document.getElementById("modal-continent").textContent = dest.continent;
    document.getElementById("modal-description").textContent = dest.description;

    const attractionsList = document.getElementById("modal-attractions-list");
    attractionsList.innerHTML = "";
    dest.attractions.forEach(attr => {
      const li = document.createElement("li");
      li.textContent = attr;
      attractionsList.appendChild(li);
    });

    const costTableBody = document.getElementById("modal-cost-table-body");
    costTableBody.innerHTML = "";
    dest.costs.table.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${row.item}</strong></td>
        <td>${row.low}</td>
        <td>${row.medium}</td>
        <td>${row.luxury}</td>
      `;
      costTableBody.appendChild(tr);
    });

    // Open Modal
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Prevent scrolling
  }

  // Modal Closing Triggers
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Enable scrolling
  }

  // --- 5. Initial Load & Deep Linking Support ---
  const urlParams = new URLSearchParams(window.location.search);
  const deepLinkId = parseInt(urlParams.get("id"));

  if (deepLinkId) {
    // If we have ?id=X in URL, highlight the modal immediately
    renderDestinations(window.destinationsData);
    showDestinationDetails(deepLinkId);
  } else {
    // Default render all
    renderDestinations(window.destinationsData);
  }
}
