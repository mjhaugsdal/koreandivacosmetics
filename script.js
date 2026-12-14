const products = [
  { id: "diva-glow-serum", name: "Diva Glow Serum", category: "Serum", price: 399, image: "assets/images/product-01.svg", alt: "Rosa serum i glassflaske", description: "Lett serum som gir huden den \"jeg har sovet 9 timer\"-gløden.", details: "Niacinamid og fugtgivende ingredienser gir en myk, jevn og lysende finish.", size: "30 ml" },
  { id: "moon-silk-nattmaske", name: "Moon Silk Nattmaske", category: "Masker", price: 349, image: "assets/images/product-02.svg", alt: "Lilla nattmaske i krukke", description: "Nattmasken som jobber mens du drømmer om nye produkter.", details: "En beroligende nattmaske som støtter hudens naturlige fuktbalanse.", size: "50 ml" },
  { id: "velvet-cleanser", name: "Velvet Cleanser", category: "Rens", price: 289, image: "assets/images/product-03.svg", alt: "Beige renseskum i tube", description: "Skånsom rens som tar av dagen uten å ta humøret.", details: "Balansert rens som fjerner smuss og makeup uten å tørke ut huden.", size: "150 ml" },
  { id: "royal-creme", name: "Royal Creme", category: "Krem", price: 429, image: "assets/images/product-04.svg", alt: "Luksuriøs ansiktskrem i krukke", description: "Rik krem med luksuriøs tekstur og hovedrolle-vibber.", details: "Nærende krem for tørr eller skittenhetspreget hud.", size: "50 ml" },
  { id: "glass-skin-toner", name: "Glass Skin Toner", category: "Toner", price: 319, image: "assets/images/product-05.svg", alt: "Rosa hudtoner i flaske", description: "Gir fylde, glød og en hudtone som ser ekstra fornøyd ut.", details: "En lett, lagkvalitets-toner som prepper huden for serum og krem.", size: "200 ml" },
  { id: "star-primer", name: "Star Primer", category: "Makeup", price: 299, image: "assets/images/product-06.svg", alt: "Makeup primer i tube", description: "Primeren som holder looken samlet gjennom hele dagen.", details: "Silkeaktig primer som gir en jevn overflate og gjør makeupen holdbar.", size: "30 ml" },
  { id: "cherry-tint", name: "Cherry Tint", category: "Makeup", price: 229, image: "assets/images/product-07.svg", alt: "Kirsebærrød lip tint", description: "Frisk farge som holder seg fin fra kaffe til kveld.", details: "En lett lip tint med byggherlig pigmentering.", size: "8 ml" },
  { id: "golden-beam", name: "Golden Beam", category: "Makeup", price: 259, image: "assets/images/product-08.svg", alt: "Gullfarget highlighter i kompakt", description: "Skimmer for kinn og øyne når du vil lyse litt ekstra.", details: "Fintmalt highlighter med varm, metallisk glød.", size: "6 g" },
  { id: "dew-mask-pack", name: "Dew Mask Pack", category: "Masker", price: 199, image: "assets/images/product-09.svg", alt: "Pakke med sheet masks", description: "Sheet masks for rask glød på travle dager.", details: "Pakke med fugtgivende masker for umiddelbar friskhet og glød.", size: "5 stk" },
  { id: "eye-luxe-balm", name: "Eye Luxe Balm", category: "Krem", price: 339, image: "assets/images/product-10.svg", alt: "Øyekrem i liten krukke", description: "Mykgjørende øyekrem som får trøtte øyne til å se velutvilte ut.", details: "Konsentrert øyekrem for tørrhet og fint preg av slitneøy.", size: "15 ml" },
  { id: "silk-spf", name: "Silk SPF", category: "Sol", price: 279, image: "assets/images/product-11.svg", alt: "Solkrem i tube", description: "Daglig SPF med lett finish - fordi glød og solfornuft går sammen.", details: "Lett solkrem med komfortabel finish og bred beskyttelse.", size: "50 ml" },
  { id: "diva-mist", name: "Diva Mist", category: "Makeup", price: 269, image: "assets/images/product-12.svg", alt: "Setting spray i flaske", description: "Setting mist som frisker opp makeupen på ett spritz.", details: "Fin tåkefinne som setter makeupen og gir en naturlig finish.", size: "80 ml" },
  { id: "ilso-nose-pack", name: "Ilso Natural Mild Clear Nose Pack", category: "Masker", price: 147, image: "assets/images/ilso.png", alt: "Ilso nesestrips mot hudormer", description: "Skånsom nesemaske som fjerner urenheter og gir et renere, glattere neseparti.", details: "Mild stripmaske utformet for å rense porene i nesepartiet.", size: "1 stk" }
];

const grid = document.querySelector(".products-grid");
const filterContainer = document.querySelector(".category-filter");
const searchInput = document.querySelector("#product-search");
const sortSelect = document.querySelector("#product-sort");
const resultsStatus = document.querySelector(".results-status");
const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");
const dialog = document.querySelector(".product-dialog");
let activeCategory = "Alle";
let cart = loadCart();

const formatPrice = (price) => `kr ${price.toLocaleString("nb-NO")}`;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("kdc-cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("kdc-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  openCart();
}

function changeQuantity(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
  saveCart();
}

function openCart() {
  cartDrawer.hidden = false;
  cartOverlay.hidden = false;
  document.body.classList.add("drawer-open");
  cartDrawer.querySelector(".cart-close").focus();
}

function closeCart() {
  cartDrawer.hidden = true;
  cartOverlay.hidden = true;
  document.body.classList.remove("drawer-open");
  document.querySelector(".cart-button").focus();
}

function renderCart() {
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = quantity;
  cartCount.setAttribute("aria-label", `${quantity} varer`);

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Handlekurven er tom.</p>';
    cartTotal.textContent = formatPrice(0);
    return;
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `<article class="cart-item">
      <img src="${product.image}" alt="">
      <div>
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)}</p>
        <div class="quantity-control" aria-label="Antall ${product.name}">
          <button type="button" data-cart-action="decrease" data-id="${product.id}" aria-label="Reduser antall">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-cart-action="increase" data-id="${product.id}" aria-label="Øk antall">+</button>
        </div>
      </div>
    </article>`;
  }).join("");
  cartTotal.textContent = formatPrice(total);
}

function renderCategories() {
  const categories = ["Alle", ...new Set(products.map((product) => product.category))];
  filterContainer.innerHTML = categories.map((category) =>
    `<button type="button" class="filter-button${category === activeCategory ? " active" : ""}" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`
  ).join("");
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let filtered = products.filter((product) =>
    (activeCategory === "Alle" || product.category === activeCategory) &&
    `${product.name} ${product.description} ${product.details} ${product.category}`.toLowerCase().includes(query)
  );

  if (sortSelect.value === "name") filtered.sort((a, b) => a.name.localeCompare(b.name, "nb"));
  if (sortSelect.value === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") filtered.sort((a, b) => b.price - a.price);

  resultsStatus.textContent = `${filtered.length} ${filtered.length === 1 ? "produkt" : "produkter"} vist`;
  grid.innerHTML = filtered.map((product) => `<article class="product-card">
    <button class="product-image-button" type="button" data-product="${product.id}" aria-label="Vis detaljer for ${product.name}">
      <img src="${product.image}" alt="${product.alt}" loading="lazy">
    </button>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <div class="card-footer">
      <span class="price">${formatPrice(product.price)}</span>
      <button class="add-button" type="button" data-add="${product.id}" aria-label="Legg ${product.name} i handlekurven">Legg i kurv</button>
    </div>
  </article>`).join("");
}

function openProduct(id) {
  const product = products.find((entry) => entry.id === id);
  if (!product) return;
  dialog.querySelector(".dialog-content").innerHTML = `
    <img src="${product.image}" alt="${product.alt}">
    <div>
      <p class="dialog-category">${product.category} · ${product.size}</p>
      <h2 id="dialog-title">${product.name}</h2>
      <p>${product.details}</p>
      <strong class="dialog-price">${formatPrice(product.price)}</strong>
      <button class="btn dialog-add" type="button" data-add="${product.id}">Legg i kurv</button>
    </div>`;
  dialog.showModal();
}

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(addButton.dataset.add);

  const productButton = event.target.closest("[data-product]");
  if (productButton) openProduct(productButton.dataset.product);

  const cartAction = event.target.closest("[data-cart-action]");
  if (cartAction) {
    const delta = cartAction.dataset.cartAction === "increase" ? 1 : -1;
    changeQuantity(cartAction.dataset.id, delta);
  }
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (!cart.length) return;
  window.location.href = "mailto:hei@koreandivacosmetics.no?subject=Bestilling fra Korean Diva Cosmetics";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !cartDrawer.hidden) closeCart();
});

renderCategories();
renderProducts();
renderCart();
