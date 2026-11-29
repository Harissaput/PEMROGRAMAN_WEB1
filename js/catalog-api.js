const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#p13-grid");
const produkRingkasan = document.querySelector("#p13-ringkasan");
const produkUnggulan = document.querySelector("#p13-unggulan");
const tombolFilter = document.querySelectorAll("[data-p13-filter]");

let products = [];
let activeCategory = "Semua";

console.log({ catalogStatus, produkGrid, produkRingkasan, produkUnggulan, tombolFilter });

function setStatus(state, message) {
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();
    renderProducts(products);
    renderFeatured(products);
    setStatus("success", `${products.length} produk berhasil dimuat.`);
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

function createEmptyState() {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = "Belum ada produk pada kategori ini.";
  return empty;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const title = document.createElement("h3");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = `Rp${product.price.toLocaleString("id-ID")}`;

  const stock = document.createElement("span");
  stock.classList.add("stock-badge");
  stock.textContent = `Stok: ${product.stock}`;

  card.append(title, category, description, price, stock);
  return card;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Request berhasil, tetapi data kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan.`;
}

function renderFeatured(items) {
  const unggulan = items.filter((product) => product.featured);
  produkUnggulan.textContent = unggulan.length > 0
    ? `Produk unggulan: ${unggulan.map((product) => product.name).join(", ")}`
    : "Belum ada produk unggulan.";
}

function applyFilter(category) {
  activeCategory = category;
  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.p13Filter ?? "Semua");
  });
});

loadProducts();