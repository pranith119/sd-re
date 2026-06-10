// TravelNest Random Trip Generator Logic (Shuffle animation, Wishlist storage)

document.addEventListener("DOMContentLoaded", () => {
  initGenerator();
});

function initGenerator() {
  const form = document.getElementById("generator-form");
  const typeSelect = document.getElementById("gen-type");
  const budgetSelect = document.getElementById("gen-budget");
  const triggerBtn = document.getElementById("surprise-trigger-btn");
  
  const slotContainer = document.getElementById("slot-machine-container");
  const slotBelt = document.getElementById("slot-machine-belt");
  const resultSection = document.getElementById("generator-result-card");
  const matchContent = document.getElementById("match-card-content");
  
  const saveWishlistBtn = document.getElementById("save-wishlist-btn");
  const detailsLink = document.getElementById("match-view-details-link");
  const wishlistContainer = document.getElementById("wishlist-list-container");

  if (!form) return;

  let chosenMatch = null;
  const SHUFFLE_ITEM_HEIGHT = 242; // matching the css height of each shuffle item

  // --- 1. Filter and Suggest Random Destination ---
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedType = typeSelect.value;
    const selectedBudget = budgetSelect.value;

    // Filter destination database
    const matches = window.destinationsData.filter(dest => {
      const matchType = selectedType === "all" || dest.type === selectedType;
      const matchBudget = selectedBudget === "all" || dest.budgetLevel === selectedBudget;
      return matchType && matchBudget;
    });

    if (matches.length === 0) {
      window.showToast("No matching destinations found. Try broadening your vibe or budget filters!", "warning");
      return;
    }

    // Select random match from matches pool
    const randomIndex = Math.floor(Math.random() * matches.length);
    chosenMatch = matches[randomIndex];

    // Disable button during animation, hide old results
    triggerBtn.disabled = true;
    resultSection.style.display = "none";

    // Play Shuffling Animation
    triggerShuffleAnimation(chosenMatch);
  });

  // --- 2. Slot Machine Scroll Animation ---
  function triggerShuffleAnimation(winner) {
    slotContainer.style.display = "block";
    slotBelt.innerHTML = "";

    // Generate shuffling sequence
    const shuffleArray = [];
    const poolSize = window.destinationsData.length;

    // Add 9 random items for the scroll effect
    for (let i = 0; i < 9; i++) {
      const randDest = window.destinationsData[Math.floor(Math.random() * poolSize)];
      shuffleArray.push(randDest);
    }
    // Add the actual winner as the 10th item (index 9)
    shuffleArray.push(winner);

    // Populate the belt DOM
    shuffleArray.forEach(dest => {
      const item = document.createElement("div");
      item.className = "shuffle-item";
      item.style.backgroundImage = `linear-gradient(rgba(13, 40, 71, 0.85), rgba(13, 40, 71, 0.85)), url('${dest.image}')`;
      item.style.backgroundSize = "cover";
      item.style.backgroundPosition = "center";
      
      item.innerHTML = `
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-secondary); letter-spacing: 2px;">SHUFFLING</span>
        <h3>${dest.name}</h3>
        <p>${dest.country}</p>
      `;
      slotBelt.appendChild(item);
    });

    // Reset translation to top
    slotBelt.style.transition = "none";
    slotBelt.style.transform = "translateY(0)";
    
    // Force layout flush to apply transition reset
    slotBelt.offsetHeight;

    // Apply translation animation (Scroll down to show the 10th item)
    // Scrolling down 9 items means we shift up by (9 * SHUFFLE_ITEM_HEIGHT)
    const translateOffset = -(9 * SHUFFLE_ITEM_HEIGHT);
    slotBelt.style.transition = "transform 1.8s cubic-bezier(0.1, 0.8, 0.25, 1)";
    slotBelt.style.transform = `translateY(${translateOffset}px)`;

    // Wait for animation to finish
    setTimeout(() => {
      slotContainer.style.display = "none";
      displayMatch(winner);
      triggerBtn.disabled = false;
    }, 1800);
  }

  // --- 3. Display Selected Match Card ---
  function displayMatch(dest) {
    const budgetIcons = "$".repeat(dest.budgetLevel === "low" ? 1 : dest.budgetLevel === "medium" ? 2 : 3);
    
    matchContent.innerHTML = `
      <div class="dest-img-container">
        <img src="${dest.image}" alt="${dest.name}, ${dest.country}">
        <span class="dest-continent-tag">${dest.continent}</span>
      </div>
      <div class="dest-card-content">
        <div class="dest-card-header">
          <h3>${dest.name}</h3>
          <p>📍 ${dest.country}</p>
        </div>
        <div style="margin-top: 1rem; color: var(--color-text-muted); font-size: 0.9rem;">
          <p>${dest.description}</p>
        </div>
        <div class="dest-card-footer">
          <span class="dest-type-tag">${dest.type}</span>
          <span class="dest-price-indicator">${budgetIcons} <span>(${dest.budgetLevel})</span></span>
        </div>
      </div>
    `;

    // Hook View Details link to open explorer with parameter
    detailsLink.setAttribute("href", `explorer.html?id=${dest.id}`);
    
    // Show match results section
    resultSection.style.display = "block";
    resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // --- 4. Wishlist Operations ---
  saveWishlistBtn.addEventListener("click", () => {
    if (!chosenMatch) return;

    const success = window.TravelStorage.add("wishlist_destinations", chosenMatch);
    if (success) {
      window.showToast(`${chosenMatch.name} added to your wishlist!`, "success");
      renderWishlist();
    } else {
      window.showToast("Destination is already in your wishlist.", "warning");
    }
  });

  function renderWishlist() {
    const list = window.TravelStorage.get("wishlist_destinations");
    wishlistContainer.innerHTML = "";

    if (list.length === 0) {
      wishlistContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem 0; color: var(--color-text-muted); font-size: 0.85rem;">
          <p>Your wishlist is currently empty. Match a destination and save it to fill this board!</p>
        </div>
      `;
      return;
    }

    list.forEach(item => {
      const el = document.createElement("div");
      el.className = "wishlist-item";
      
      el.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="wishlist-item-info">
          <h5>${item.name}</h5>
          <p>📍 ${item.country}</p>
        </div>
        <button class="wishlist-remove-btn" data-id="${item.id}" aria-label="Remove ${item.name} from wishlist">
          <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      `;

      wishlistContainer.appendChild(el);
    });
  }

  // Handle wishlist deletions via event delegation
  wishlistContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".wishlist-remove-btn");
    if (btn) {
      const itemId = parseInt(btn.getAttribute("data-id"));
      const list = window.TravelStorage.get("wishlist_destinations");
      const filtered = list.filter(item => item.id !== itemId);
      
      window.TravelStorage.set("wishlist_destinations", filtered);
      window.showToast("Removed from wishlist.", "warning");
      renderWishlist();
    }
  });

  // Initial load
  renderWishlist();
}
