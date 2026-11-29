// ============================================================================
//  app.js  —  THE WIRING  (connects the page to the logic)
// ----------------------------------------------------------------------------
//  You usually don't need to edit this file. It does three jobs:
//    1. READ  the filter controls into one plain `criteria` object.
//    2. CALL  the pure logic in filters.js and cart.js.
//    3. DRAW  results and the cart by turning arrays into HTML with .map().
// ============================================================================

import { products } from "./data.js";
import { applyFilters } from "./filters-starter.js";
import {
  withSubtotals,
  cartTotal,
  cartItemCount,
  addToCart,
  setQty,
  removeFromCart,
} from "./cart-starter.js";

// ---- grab the elements once ------------------------------------------------
const grid = document.getElementById("grid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("search");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const ratingSelect = document.getElementById("rating");
const sortSelect = document.getElementById("sort");
const inStockToggle = document.getElementById("inStock");
const categoryBox = document.getElementById("categoryBox");
const clearBtn = document.getElementById("clearBtn");

// cart elements
const cartBtn = document.getElementById("cartBtn");
const cartCountEl = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartLinesEl = document.getElementById("cartLines");
const cartTotalEl = document.getElementById("cartTotal");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartClose = document.getElementById("cartClose");

// ---- build the category checkboxes from the data ---------------------------
// Object/array practice: get every unique category out of the product list.
const allCategories = [...new Set(products.map((p) => p.category))].sort();

categoryBox.innerHTML = allCategories
  .map(
    (cat) => `
    <label class="check">
      <input type="checkbox" value="${cat}" class="cat" />
      <span>${cat}</span>
    </label>`,
  )
  .join("");

// ---- app state -------------------------------------------------------------
let cart = []; // an ARRAY OF OBJECTS: each line is { ...product, qty }

// ---- 1. READ the UI into a criteria object ---------------------------------
function readCriteria() {
  const checked = [...document.querySelectorAll(".cat:checked")].map(
    (c) => c.value,
  );

  return {
    search: searchInput.value,
    categories: checked,
    minPrice: minPriceInput.value === "" ? null : Number(minPriceInput.value),
    maxPrice: maxPriceInput.value === "" ? null : Number(maxPriceInput.value),
    minRating: Number(ratingSelect.value), // "0" | "4" | "4.5"
    inStockOnly: inStockToggle.checked,
    sortBy: sortSelect.value,
  };
}

// ---- draw one product card (returns an HTML string) ------------------------
function cardHTML(p) {
  const priceBlock = p.onSale
    ? `<span class="price">$${p.price}</span>
       <span class="old-price">$${p.oldPrice}</span>`
    : `<span class="price">$${p.price}</span>`;

  return `
    <article class="card ${p.inStock ? "" : "is-out"}">
      <div class="thumb" style="--accent:${p.color}">
        ${p.onSale ? `<span class="badge">Sale</span>` : ""}
        ${p.inStock ? "" : `<span class="badge badge--out">Sold out</span>`}
        ${icon(p.category)}
      </div>
      <div class="body">
        <div class="brand">${p.brand}</div>
        <h3 class="name">${p.name}</h3>
        <div class="stars" title="${p.rating} out of 5">
          ${stars(p.rating)}
          <span class="rating-num">${p.rating.toFixed(1)}</span>
          <span class="reviews">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="tag">${p.category}</div>
        <div class="price-row">${priceBlock}</div>
        <button class="add" data-id="${p.id}" ${p.inStock ? "" : "disabled"}>
          ${p.inStock ? "Add to cart" : "Sold out"}
        </button>
      </div>
    </article>`;
}

// ---- 3. DRAW the whole grid ------------------------------------------------
// The heart of it: an array of objects → .map() → an array of HTML strings →
// joined into the grid. Change the array, the UI follows.
function render(list) {
  grid.innerHTML = list.map(cardHTML).join("");

  resultCount.textContent = `Showing ${list.length} of ${products.length} products`;

  emptyState.hidden = list.length !== 0; // an empty screen guides, not dead-ends
}

// ---- the filter loop: read → filter → draw ---------------------------------
function update() {
  const criteria = readCriteria();
  const visible = applyFilters(products, criteria); // ← logic from filters.js
  render(visible);
}

// ============================================================================
//  CART — where map() and reduce() do their work (logic lives in cart.js)
// ============================================================================

// one cart line → a row of HTML (another map → UI, just like the grid)
function cartRow(line) {
  return `
    <div class="cart-row" data-id="${line.id}">
      <div class="cart-info">
        <div class="cart-name">${line.brand} ${line.name}</div>
        <div class="cart-unit">$${line.price} each</div>
      </div>
      <div class="qty">
        <button class="qty-btn" data-act="dec" aria-label="Decrease">−</button>
        <span class="qty-num">${line.qty}</span>
        <button class="qty-btn" data-act="inc" aria-label="Increase">+</button>
      </div>
      <div class="cart-sub">$${line.subtotal.toFixed(2)}</div>
      <button class="cart-remove" data-act="remove" aria-label="Remove">×</button>
    </div>`;
}

function renderCart() {
  const lines = withSubtotals(cart); // MAP → each line gets a subtotal
  cartLinesEl.innerHTML = lines.map(cartRow).join(""); // MAP → UI rows

  const total = cartTotal(cart); // REDUCE → one number (money)
  const count = cartItemCount(cart); // REDUCE → one number (badge)

  cartTotalEl.textContent = "$" + total.toFixed(2);
  cartCountEl.textContent = count;
  cartCountEl.hidden = count === 0;
  cartEmptyEl.hidden = cart.length !== 0;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.hidden = false;
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.hidden = true;
}

// Add-to-cart: one listener on the grid handles every card's button.
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add");
  if (!btn || btn.disabled) return;
  const id = Number(btn.dataset.id);
  const product = products.find((p) => p.id === id); // find the record (slide 9)
  cart = addToCart(cart, product); // new cart array back
  renderCart();
  cartBtn.classList.remove("pulse");
  void cartBtn.offsetWidth; // restart the animation
  cartBtn.classList.add("pulse"); // little feedback bump
});

// Quantity +/- and remove: one listener on the cart list handles every row.
cartLinesEl.addEventListener("click", (e) => {
  const row = e.target.closest(".cart-row");
  const act = e.target.dataset.act;
  if (!row || !act) return;
  const id = Number(row.dataset.id);

  if (act === "inc") {
    const item = cart.find((i) => i.id === id);
    cart = setQty(cart, id, item.qty + 1);
  } else if (act === "dec") {
    const item = cart.find((i) => i.id === id);
    cart = setQty(cart, id, item.qty - 1);
  } else if (act === "remove") {
    cart = removeFromCart(cart, id);
  }
  renderCart();
});

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ---- filter listeners ------------------------------------------------------
[searchInput, minPriceInput, maxPriceInput].forEach((el) =>
  el.addEventListener("input", update),
);
[ratingSelect, sortSelect, inStockToggle, categoryBox].forEach((el) =>
  el.addEventListener("change", update),
);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  minPriceInput.value = "";
  maxPriceInput.value = "";
  ratingSelect.value = "0";
  sortSelect.value = "featured";
  inStockToggle.checked = false;
  document.querySelectorAll(".cat:checked").forEach((c) => (c.checked = false));
  update();
});

// ---- first paint -----------------------------------------------------------
update();
renderCart();

// ============================================================================
//  Little helpers for the visuals (not part of the lesson — just for looks).
// ============================================================================

// Star row: full / half / empty based on the rating.
function stars(rating) {
  let out = "";
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) out += `<span class="star full">★</span>`;
    else if (rating >= i - 0.5) out += `<span class="star half">★</span>`;
    else out += `<span class="star">★</span>`;
  }
  return out;
}

// A simple inline-SVG picture for each category, tinted by the product color.
function icon(category) {
  const svgs = {
    Headphones: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <path d="M14 38v-6a18 18 0 0 1 36 0v6"/>
        <rect x="10" y="36" width="10" height="16" rx="4" fill="currentColor" stroke="none"/>
        <rect x="44" y="36" width="10" height="16" rx="4" fill="currentColor" stroke="none"/>
      </svg>`,
    Earbuds: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <path d="M24 20c-6 2-9 9-7 16 1 5 6 6 8 2l3-9c1-4-1-10-4-9z" fill="currentColor" stroke="none"/>
        <path d="M40 20c6 2 9 9 7 16-1 5-6 6-8 2l-3-9c-1-4 1-10 4-9z" fill="currentColor" stroke="none"/>
        <path d="M24 38v8M40 38v8"/>
      </svg>`,
    Speakers: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3">
        <rect x="18" y="10" width="28" height="44" rx="6"/>
        <circle cx="32" cy="38" r="9" fill="currentColor" stroke="none"/>
        <circle cx="32" cy="20" r="3" fill="currentColor" stroke="none"/>
      </svg>`,
    Smartwatches: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <rect x="20" y="20" width="24" height="24" rx="6" fill="currentColor" stroke="none"/>
        <path d="M26 20l2-8h8l2 8M26 44l2 8h8l2-8"/>
      </svg>`,
    Keyboards: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <rect x="8" y="22" width="48" height="24" rx="4"/>
        <path d="M16 30h0M24 30h0M32 30h0M40 30h0M48 30h0M20 38h24" stroke-width="4"/>
      </svg>`,
  };
  return `<div class="art">${svgs[category] || ""}</div>`;
}
