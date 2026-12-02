
const destinations = [
  {
    id: 1,
    name: "Hunza Valley",
    country: "Pakistan",
    region: "Gilgit-Baltistan",
    category: "mountains",
    area: "pakistan",
    tag: "Mountain Escape",
    image: "https://images.unsplash.com/photo-1566837497312-7be4a5e4f4b4?auto=format&fit=crop&w=900&q=85",
    short: "Beautiful mountains, peaceful villages and turquoise lakes.",
    description: "Hunza Valley is famous for its amazing mountain views, beautiful lakes, historic forts and welcoming people. It is one of the most beautiful destinations in Pakistan.",
    season: "April - October",
    type: "Nature & Adventure"
  },
  {
    id: 2,
    name: "Skardu",
    country: "Pakistan",
    region: "Gilgit-Baltistan",
    category: "mountains",
    area: "pakistan",
    tag: "Adventure",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=85",
    short: "Explore lakes, mountains and beautiful cold deserts.",
    description: "Skardu is a beautiful destination surrounded by high mountains, lakes and unique landscapes. Visit Shangrila, Kachura Lake and Katpana Desert.",
    season: "May - September",
    type: "Adventure"
  },
  {
    id: 3,
    name: "Fairy Meadows",
    country: "Pakistan",
    region: "Gilgit-Baltistan",
    category: "mountains",
    area: "pakistan",
    tag: "Hidden Gem",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
    short: "Green meadows with breathtaking mountain views.",
    description: "Fairy Meadows is a magical location with beautiful green fields and views of Nanga Parbat. It is ideal for camping and trekking.",
    season: "June - September",
    type: "Camping & Trekking"
  },
  {
    id: 4,
    name: "Swat Valley",
    country: "Pakistan",
    region: "Khyber Pakhtunkhwa",
    category: "mountains",
    area: "pakistan",
    tag: "Nature",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
    short: "Green valleys, rivers and beautiful mountain views.",
    description: "Swat is known for its natural beauty, rivers, green mountains and peaceful atmosphere. Explore Kalam and Malam Jabba.",
    season: "March - October",
    type: "Nature & Relaxation"
  },
  {
    id: 5,
    name: "Karachi",
    country: "Pakistan",
    region: "Sindh",
    category: "city",
    area: "pakistan",
    tag: "City Life",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85",
    short: "A lively city with beaches, food and culture.",
    description: "Karachi is Pakistan's largest city. Discover Clifton Beach, historic places, busy markets and delicious food.",
    season: "November - February",
    type: "Food & Culture"
  },
  {
    id: 6,
    name: "Lahore",
    country: "Pakistan",
    region: "Punjab",
    category: "city",
    area: "pakistan",
    tag: "Heritage",
    image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=900&q=85",
    short: "Historic buildings, colourful bazaars and famous food.",
    description: "Lahore is full of history and culture. Visit Badshahi Mosque, Lahore Fort and the famous food streets.",
    season: "October - March",
    type: "History & Food"
  },
  {
    id: 7,
    name: "Istanbul",
    country: "Türkiye",
    region: "Türkiye",
    category: "city",
    area: "international",
    tag: "Culture",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85",
    short: "A beautiful city connecting Europe and Asia.",
    description: "Istanbul is famous for its historical mosques, beautiful architecture, markets and Bosphorus views.",
    season: "April - May",
    type: "Culture & History"
  },
  {
    id: 8,
    name: "Bali",
    country: "Indonesia",
    region: "Indonesia",
    category: "beach",
    area: "international",
    tag: "Island Escape",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
    short: "Tropical beaches, green rice fields and beautiful temples.",
    description: "Bali offers beautiful beaches, waterfalls, temples and tropical landscapes. It is perfect for a relaxing holiday.",
    season: "April - October",
    type: "Beach & Relaxation"
  },
  {
    id: 9,
    name: "Paris",
    country: "France",
    region: "France",
    category: "city",
    area: "international",
    tag: "Iconic City",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    short: "Romantic streets, art and beautiful architecture.",
    description: "Paris is famous for the Eiffel Tower, Louvre Museum, beautiful streets and charming cafes.",
    season: "April - June",
    type: "Art & City Life"
  },
  {
    id: 10,
    name: "Santorini",
    country: "Greece",
    region: "Greece",
    category: "beach",
    area: "international",
    tag: "Coastal Beauty",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85",
    short: "White buildings, blue domes and amazing sea views.",
    description: "Santorini is a beautiful Greek island known for its sunsets, coastal villages and volcanic beaches.",
    season: "May - October",
    type: "Beach Holiday"
  },
  {
    id: 11,
    name: "Dubai",
    country: "UAE",
    region: "United Arab Emirates",
    category: "city",
    area: "international",
    tag: "Modern City",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
    short: "Modern buildings, desert adventures and shopping.",
    description: "Dubai combines modern architecture, traditional markets, beaches and desert experiences.",
    season: "November - March",
    type: "City & Adventure"
  },
  {
    id: 12,
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Switzerland",
    category: "mountains",
    area: "international",
    tag: "Mountain Beauty",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85",
    short: "Snowy mountains, beautiful lakes and scenic villages.",
    description: "The Swiss Alps are famous for their mountain views, beautiful villages, lakes and adventure activities.",
    season: "June - September",
    type: "Nature & Adventure"
  }
];

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("destinationSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("destinationModal");

let activeFilter = "all";

// Filter and search destinations
function renderDestinations() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filtered = destinations.filter(place => {
    const matchesSearch =
      `${place.name} ${place.country} ${place.region} ${place.tag}`
      .toLowerCase()
      .includes(searchText);

    let matchesCategory = true;

    if (activeFilter === "pakistan" ||
        activeFilter === "international") {
      matchesCategory = place.area === activeFilter;
    } else if (activeFilter !== "all") {
      matchesCategory = place.category === activeFilter;
    }

    return matchesSearch && matchesCategory;
  });

  grid.innerHTML = filtered.map(place => `
    <article class="destination-card">
      <div class="card-image-wrap">
        <img
          src="${place.image}"
          alt="${place.name}"
          class="card-image"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80';"
        >
        <span class="card-tag">${place.tag}</span>
        <button class="card-heart" type="button"
          aria-label="Save ${place.name}">♡</button>
      </div>

      <div class="card-content">
        <p class="card-location">${place.region}</p>
        <h3 class="card-title">${place.name}</h3>
        <p class="card-description">${place.short}</p>

        <div class="card-bottom">
          <span class="card-season">✦ ${place.season}</span>
          <button class="details-link" data-details="${place.id}">
            View Details →
          </button>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

// Category filter buttons
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    renderDestinations();
  });
});

// Search functionality
searchInput.addEventListener("input", renderDestinations);

// Open destination details modal
function openModal(id) {
  const place = destinations.find(item => item.id === Number(id));

  if (!place) return;

  document.getElementById("modalImage").src = place.image;
  document.getElementById("modalRegion").textContent = place.region;
  document.getElementById("modalTitle").textContent = place.name;
  document.getElementById("modalDescription").textContent = place.description;
  document.getElementById("modalSeason").textContent = place.season;
  document.getElementById("modalType").textContent = place.type;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

// Close modal
function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  const detailsButton = event.target.closest("[data-details]");

  if (detailsButton) {
    openModal(detailsButton.dataset.details);
  }

  const heartButton = event.target.closest(".card-heart");

  if (heartButton) {
    const saved = heartButton.classList.toggle("saved");
    heartButton.textContent = saved ? "♥" : "♡";
    heartButton.style.color = saved ? "#ed795f" : "";
  }
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", closeModal);
});

// Close modal using Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Reset search and filters
document.getElementById("resetSearch").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "all";

  filterButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "all"
    );
  });

  renderDestinations();
});

// Pakistan banner button
document.getElementById("pakistanExplore").addEventListener("click", () => {
  activeFilter = "pakistan";
  searchInput.value = "";

  filterButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "pakistan"
    );
  });

  renderDestinations();
  document.getElementById("discover").scrollIntoView({
    behavior: "smooth"
  });
});

// Initial display
renderDestinations();
