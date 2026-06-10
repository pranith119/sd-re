// TravelNest Trip Budget Planner Logic (Math, Counter, LocalStorage history)

document.addEventListener("DOMContentLoaded", () => {
  initBudgetPlanner();
});

function initBudgetPlanner() {
  const destSelect = document.getElementById("budget-destination");
  const form = document.getElementById("budget-planner-form");
  const resultsContainer = document.getElementById("budget-results-container");
  
  const counterTotal = document.getElementById("counter-total");
  const statusBox = document.getElementById("budget-status-box");
  const statusTitle = document.getElementById("budget-status-title");
  const statusDesc = document.getElementById("budget-status-desc");
  const adequacyBar = document.getElementById("adequacy-bar");
  const progressPercent = document.getElementById("progress-percentage");
  
  const saveBtn = document.getElementById("save-budget-btn");
  const resetBtn = document.getElementById("reset-budget-btn");
  const savedGrid = document.getElementById("saved-budgets-list");

  if (!destSelect) return;

  // Track active calculation details in memory
  let activeCalculation = null;

  // --- 1. Populate Destination Dropdown ---
  function populateDestinations() {
    // Sort destinations alphabetically
    const sortedDests = [...window.destinationsData].sort((a, b) => a.name.localeCompare(b.name));
    
    sortedDests.forEach(dest => {
      const opt = document.createElement("option");
      opt.value = dest.id;
      opt.textContent = `${dest.name} (${dest.country})`;
      destSelect.appendChild(opt);
    });
  }
  populateDestinations();

  // --- 2. Budget Calculation & Animation ---
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const destId = parseInt(destSelect.value);
    const days = parseInt(document.getElementById("budget-days").value);
    const dailyBudget = parseFloat(document.getElementById("budget-daily").value);

    const dest = window.destinationsData.find(d => d.id === destId);
    if (!dest) {
      window.showToast("Destination data not found.", "error");
      return;
    }

    const totalCost = dailyBudget * days;

    // Evaluate budget tier
    let statusClass = "moderate";
    let statusLabel = "Moderate Budget";
    let statusText = "You can afford mid-range hotels, local dining, and daily guided activities.";
    
    const lowBenchmark = dest.costs.dailyAverage.low;
    const medBenchmark = dest.costs.dailyAverage.medium;

    if (dailyBudget <= lowBenchmark) {
      statusClass = "low";
      statusLabel = "Low / Backpacker Budget";
      statusText = "Hostels, street food, and self-guided tours are recommended. Great for budget-conscious explorers!";
    } else if (dailyBudget > medBenchmark) {
      statusClass = "luxury";
      statusLabel = "Luxury / Premium Budget";
      statusText = "High-end resorts, fine dining, private transfers, and helicopter or yacht tours are easily within range!";
    }

    // Calculate budget adequacy compared to the ideal Medium standard
    // (A percentage of how well their budget meets the typical daily benchmark)
    const adequacyPercentage = Math.min(100, Math.round((dailyBudget / medBenchmark) * 100));

    activeCalculation = {
      id: Date.now(),
      destId: dest.id,
      destName: dest.name,
      destCountry: dest.country,
      days: days,
      dailyBudget: dailyBudget,
      totalCost: totalCost,
      statusClass: statusClass,
      statusLabel: statusLabel,
      percentage: adequacyPercentage
    };

    // Show results container
    resultsContainer.style.display = "block";
    resultsContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });

    // Animate Number Counter
    animateCounter(totalCost);

    // Update Status Box Styling
    statusBox.className = `budget-tier-box ${statusClass}`;
    statusTitle.textContent = statusLabel;
    statusDesc.textContent = statusText;

    // Update Progress Bar
    setTimeout(() => {
      progressPercent.textContent = `${adequacyPercentage}%`;
      adequacyBar.style.width = `${adequacyPercentage}%`;
      adequacyBar.setAttribute("aria-valuenow", adequacyPercentage);
      
      // Dynamic color class mapping
      adequacyBar.className = "progress-bar";
      if (adequacyPercentage < 50) {
        adequacyBar.classList.add("red");
      } else if (adequacyPercentage >= 50 && adequacyPercentage < 85) {
        adequacyBar.classList.add("orange");
      } else {
        adequacyBar.classList.add("green");
      }
    }, 100);
  });

  // Helper: Animated counter count-up
  function animateCounter(targetValue) {
    const duration = 1200; // ms
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * targetValue);
      
      counterTotal.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterTotal.textContent = Math.round(targetValue).toLocaleString();
      }
    }
    requestAnimationFrame(update);
  }

  // --- 3. Save Trip Plan Logic ---
  saveBtn.addEventListener("click", () => {
    if (!activeCalculation) return;

    // Add to Local Storage
    const success = window.TravelStorage.add("saved_budgets", activeCalculation);
    if (success) {
      window.showToast(`Saved trip budget for ${activeCalculation.destName}!`, "success");
      renderSavedHistory();
    } else {
      window.showToast("This plan was already saved.", "warning");
    }
  });

  // Reset Button
  resetBtn.addEventListener("click", () => {
    form.reset();
    resultsContainer.style.display = "none";
    activeCalculation = null;
    window.showToast("Calculator reset.", "warning");
  });

  // --- 4. Render Saved History ---
  function renderSavedHistory() {
    const list = window.TravelStorage.get("saved_budgets");
    savedGrid.innerHTML = "";

    if (list.length === 0) {
      savedGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
          <p>No saved itineraries found. Plan a trip above and save it to view your history here.</p>
        </div>
      `;
      return;
    }

    // Sort list by newest saved
    const sorted = [...list].sort((a, b) => b.id - a.id);

    sorted.forEach(item => {
      const card = document.createElement("div");
      card.className = "card saved-budget-card";
      
      card.innerHTML = `
        <span class="saved-budget-badge ${item.statusClass}">${item.statusLabel.split(" ")[0]}</span>
        <h4>${item.destName}</h4>
        <p class="saved-budget-meta">📍 ${item.destCountry} &bull; 🗓 ${item.days} days</p>
        <div style="display: flex; justify-content: space-between; align-items: flex-end;">
          <div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">Est. Total Cost</div>
            <div class="saved-budget-total">$${Math.round(item.totalCost).toLocaleString()}</div>
          </div>
          <button class="delete-saved-btn" data-id="${item.id}" aria-label="Delete saved itinerary">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
          </button>
        </div>
      `;

      savedGrid.appendChild(card);
    });
  }

  // Handle Event delegation for deletes
  savedGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-saved-btn");
    if (btn) {
      const planId = parseInt(btn.getAttribute("data-id"));
      const list = window.TravelStorage.get("saved_budgets");
      const filtered = list.filter(item => item.id !== planId);
      
      window.TravelStorage.set("saved_budgets", filtered);
      window.showToast("Trip plan removed from history.", "warning");
      renderSavedHistory();
    }
  });

  // Initial load
  renderSavedHistory();
}
