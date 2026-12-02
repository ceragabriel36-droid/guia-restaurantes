const CATEGORIES = [
  { id: "Restaurantes", name: "Restaurantes", icon: "🍔" },
  { id: "Arepas y Criollo", name: "Arepas y Criollo", icon: "🫓" },
  { id: "Cafés y Postres", name: "Cafés y Postres", icon: "☕" },
  { id: "Farmacias", name: "Farmacias", icon: "💊" }
];

const STORES = [
  {
    id: "sabores-del-avila",
    name: "Sabores del Ávila",
    category: "Arepas y Criollo",
    rating: "4.8",
    eta: "20-30 min",
    delivery: "$1.50",
    zones: ["Caracas · Chacao", "Caracas · Altamira"],
    description: "Arepas horneadas, pabellón criollo y raciones caseras preparadas al momento.",
    menu: [
      { id: "m1", name: "Arepa Reina Pepiada", desc: "Pollo desmechado, aguacate fresco y toque de cilantro.", price: 4.5 },
      { id: "m2", name: "Ración de Tequeños (6 und)", desc: "Queso blanco tradicional con salsa de ajo.", price: 5.0 },
      { id: "m3", name: "Papelón con Limón", desc: "Bebida fría artesanal bien refrescante.", price: 2.0 }
    ]
  },
  {
    id: "burger-estacion",
    name: "Burger Estación",
    category: "Restaurantes",
    rating: "4.7",
    eta: "25-35 min",
    delivery: "$2.00",
    zones: ["Caracas · Chacao", "Caracas · Las Mercedes"],
    description: "Hamburguesas a la plancha, papas rústicas y combos rápidos para compartir.",
    menu: [
      { id: "m4", name: "Clásica SaborYa", desc: "Carne de res, queso cheddar, lechuga, tomate y salsa de la casa.", price: 7.5 },
      { id: "m5", name: "Papas Fritas Medianas", desc: "Crocantes por fuera y suaves por dentro.", price: 3.0 },
      { id: "m6", name: "Refresco de Cola (355 ml)", desc: "Bien frío para acompañar tu orden.", price: 1.5 }
    ]
  },
  {
    id: "cafe-mirador",
    name: "Café Mirador",
    category: "Cafés y Postres",
    rating: "4.9",
    eta: "15-25 min",
    delivery: "$1.00",
    zones: ["Caracas · Altamira", "Caracas · Chacao"],
    description: "Café de especialidad, cachitos recién horneados y tortas por porción.",
    menu: [
      { id: "m7", name: "Cappuccino Mediano", desc: "Espresso balanceado con espuma cremosa de leche.", price: 3.5 },
      { id: "m8", name: "Cachito de Jamón", desc: "Masa suave horneada cada mañana.", price: 2.5 },
      { id: "m9", name: "Porción de Torta de Chocolate", desc: "Bizcocho húmedo con cobertura de cacao.", price: 4.0 }
    ]
  },
  {
    id: "farma-rapida",
    name: "FarmaRápida 24h",
    category: "Farmacias",
    rating: "4.6",
    eta: "20-30 min",
    delivery: "$1.50",
    zones: ["Caracas · El Paraíso", "Caracas · Chacao", "Caracas · Las Mercedes"],
    description: "Cuidado personal, hidratación y productos esenciales de uso diario.",
    menu: [
      { id: "m10", name: "Agua Mineral (1.5 L)", desc: "Presentación familiar sin gas.", price: 1.5 },
      { id: "m11", name: "Gel Antibacterial (250 ml)", desc: "Uso diario con aloe vera.", price: 3.2 },
      { id: "m12", name: "Suero de Rehidratación", desc: "Sabor suave listo para tomar.", price: 2.8 }
    ]
  }
];

const STORAGE_KEYS = {
  zone: "saborya_zone",
  category: "saborya_category",
  search: "saborya_search",
  storeId: "saborya_store_id",
  cart: "saborya_cart"
};

function getZone() {
  return localStorage.getItem(STORAGE_KEYS.zone) || "Caracas · Chacao";
}

function setZone(zone) {
  localStorage.setItem(STORAGE_KEYS.zone, zone);
}

function getSelectedStore() {
  const id = localStorage.getItem(STORAGE_KEYS.storeId);
  return STORES.find((s) => s.id === id) || STORES[0];
}

function openStoreDetail(storeId) {
  localStorage.setItem(STORAGE_KEYS.storeId, storeId);
  window.location.href = "./detalle.html";
}

function goToCatalog(options = {}) {
  if (typeof options.category === "string") {
    localStorage.setItem(STORAGE_KEYS.category, options.category);
  }
  if (typeof options.search === "string") {
    localStorage.setItem(STORAGE_KEYS.search, options.search);
  }
  window.location.href = "./listado.html";
}

function initZoneSelector() {
  const select = document.getElementById("zone-select");
  if (!select) return;

  const currentZone = getZone();
  select.value = currentZone;

  const heroZone = document.getElementById("hero-zone");
  if (heroZone) heroZone.textContent = currentZone;

  select.addEventListener("change", (e) => {
    setZone(e.target.value);
    if (heroZone) heroZone.textContent = e.target.value;
    const page = document.body.dataset.page;
    if (page === "home") renderHomeFeatured();
    if (page === "catalog") renderCatalog();
  });
}

function createStoreCard(store) {
  const article = document.createElement("article");
  article.className = "store-card";
  article.innerHTML =
    "<div>" +
    '<div class="store-top">' +
    '<span class="store-tag">' + store.category + "</span>" +
    '<span class="store-rating">★ ' + store.rating + "</span>" +
    "</div>" +
    '<h3 class="store-name">' + store.name + "</h3>" +
    '<p class="store-desc">' + store.description + "</p>" +
    "</div>" +
    '<div class="store-meta">' +
    "<span>⏱ " + store.eta + "</span>" +
    "<span>🛵 Envío " + store.delivery + "</span>" +
    "</div>";
  article.style.cursor = "pointer";
  article.addEventListener("click", () => openStoreDetail(store.id));
  return article;
}

function renderHomeCategories() {
  const grid = document.getElementById("categories-grid");
  if (!grid) return;

  grid.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-card";
    btn.innerHTML =
      '<span class="category-icon" aria-hidden="true">' + cat.icon + "</span>" +
      "<span>" + cat.name + "</span>";
    btn.addEventListener("click", () => goToCatalog({ category: cat.id, search: "" }));
    grid.appendChild(btn);
  });
}

function renderHomeFeatured() {
  const grid = document.getElementById("featured-stores");
  if (!grid) return;

  const zone = getZone();
  const matching = STORES.filter((s) => s.zones.includes(zone));
  const listToShow = matching.length > 0 ? matching : STORES.slice(0, 3);

  grid.innerHTML = "";
  listToShow.forEach((store) => grid.appendChild(createStoreCard(store)));
}

function initHomePage() {
  renderHomeCategories();
  renderHomeFeatured();

  const form = document.getElementById("home-search-form");
  const input = document.getElementById("home-search-input");
  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      goToCatalog({ category: "Todos", search: input.value.trim() });
    });
  }
}

function renderCatalog() {
  const chipsContainer = document.getElementById("filter-chips");
  const storesContainer = document.getElementById("catalog-stores");
  const summaryEl = document.getElementById("catalog-summary");
  const searchInput = document.getElementById("catalog-search-input");
  if (!chipsContainer || !storesContainer) return;

  let activeCategory = localStorage.getItem(STORAGE_KEYS.category) || "Todos";
  let searchTerm = localStorage.getItem(STORAGE_KEYS.search) || "";

  if (searchInput && searchInput.value !== searchTerm) {
    searchInput.value = searchTerm;
  }

  const allCategories = ["Todos", ...CATEGORIES.map((c) => c.id)];
  chipsContainer.innerHTML = "";

  allCategories.forEach((catName) => {
    const chip = document.createElement("button");
    chip.className = "chip-btn " + (activeCategory === catName ? "active" : "");
    chip.type = "button";
    chip.textContent = catName;
    chip.addEventListener("click", () => {
      activeCategory = catName;
      localStorage.setItem(STORAGE_KEYS.category, activeCategory);
      renderCatalog();
    });
    chipsContainer.appendChild(chip);
  });

  const zone = getZone();
  const filtered = STORES.filter((store) => {
    const matchesCat = activeCategory === "Todos" || store.category === activeCategory;
    const query = searchTerm.toLowerCase();
    const matchesQuery =
      !query ||
      store.name.toLowerCase().includes(query) ||
      store.category.toLowerCase().includes(query) ||
      store.description.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (summaryEl) {
    summaryEl.textContent = filtered.length + " local(es) encontrado(s) · Zona activa: " + zone;
  }

  storesContainer.innerHTML = "";
  if (filtered.length === 0) {
    storesContainer.innerHTML = '<div class="empty-state"><p>No encontramos locales con ese filtro en este momento.</p></div>';
    return;
  }

  filtered.forEach((store) => storesContainer.appendChild(createStoreCard(store)));
}

function initCatalogPage() {
  const searchInput = document.getElementById("catalog-search-input");
  if (searchInput) {
    searchInput.value = localStorage.getItem(STORAGE_KEYS.search) || "";
    searchInput.addEventListener("input", (e) => {
      localStorage.setItem(STORAGE_KEYS.search, e.target.value);
      renderCatalog();
    });
  }
  renderCatalog();
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.cart)) || [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(items));
}

function renderCartSummary() {
  const listEl = document.getElementById("selected-items");
  const totalEl = document.getElementById("total-price");
  if (!listEl || !totalEl) return;

  const cart = getCart();
  listEl.innerHTML = "";

  if (cart.length === 0) {
    listEl.innerHTML = '<li class="empty-msg">A\u00fan no has agregado productos.</li>';
    totalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.innerHTML = "<span>" + item.qty + "x " + item.name + "</span><strong>$" + (item.price * item.qty).toFixed(2) + "</strong>";
    listEl.appendChild(li);
  });

  totalEl.textContent = "$" + total.toFixed(2);
}

function initDetailPage() {
  const banner = document.getElementById("store-banner");
  const menuList = document.getElementById("menu-list");
  const clearBtn = document.getElementById("btn-clear-list");
  if (!banner || !menuList) return;

  const store = getSelectedStore();

  banner.innerHTML =
    '<span class="store-tag">' + store.category + "</span>" +
    '<h1 id="store-detail-name">' + store.name + "</h1>" +
    "<p>" + store.description + "</p>" +
    '<div class="store-meta">' +
    "<span>★ " + store.rating + "</span>" +
    "<span>⏱ " + store.eta + "</span>" +
    "<span>🛵 Envío " + store.delivery + "</span>" +
    "</div>";

  menuList.innerHTML = "";
  store.menu.forEach((dish) => {
    const row = document.createElement("div");
    row.className = "menu-item";
    row.innerHTML =
      "<div>" +
      "<h3>" + dish.name + "</h3>" +
      "<p>" + dish.desc + "</p>" +
      "</div>" +
      '<div class="menu-item-right">' +
      '<span class="menu-price">$' + dish.price.toFixed(2) + "</span>" +
      '<button type="button" class="btn-add">Agregar</button>' +
      "</div>";

    row.querySelector(".btn-add").addEventListener("click", () => {
      const cart = getCart();
      const existing = cart.find((item) => item.id === dish.id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
      }
      saveCart(cart);
      renderCartSummary();
    });

    menuList.appendChild(row);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveCart([]);
      renderCartSummary();
    });
  }

  renderCartSummary();
}

document.addEventListener("DOMContentLoaded", () => {
  initZoneSelector();
  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "catalog") initCatalogPage();
  if (page === "detail") initDetailPage();
}); // Interacciones de tu recreación (JavaScript puro)