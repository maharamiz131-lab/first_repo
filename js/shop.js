/* =====================================================================
   MAISON LUMIÈRE — shop page (shop.js)
   ---------------------------------------------------------------------
   Only runs on shop.html. Jobs:
     - draw the full product list
     - let visitors filter by collection / badge ("chips")
     - let visitors sort by price or rating
     - read a ?collection=... link from the home page cards
   ===================================================================== */

/* The filters. Each entry is a function that returns true when a
   product should be shown for that chip. */
const FILTERS = {
  all: function (p) { return true; },
  women: function (p) { return p.collection === "women"; },
  men: function (p) { return p.collection === "men"; },
  unisex: function (p) { return p.collection === "unisex"; },
  best: function (p) { return p.badge === "Best Seller"; },
  newest: function (p) { return p.badge === "New"; },
};

/* Map the ?collection= value sent from the home page cards to a filter. */
const COLLECTION_TO_FILTER = {
  forher: "women",
  forhim: "men",
  unisex: "unisex",
  icons: "best",
};

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("shopGrid");
  const chips = document.querySelectorAll(".chip[data-filter]");
  const sortSelect = document.getElementById("sortSelect");
  const countEl = document.getElementById("shopCount");
  const emptyEl = document.getElementById("shopEmpty");
  if (!grid) return;

  let activeFilter = "all";
  let activeSort = "featured";

  /* ---------- helpers ---------- */

  /* Return the currently matching products, in the chosen order. */
  function currentProducts() {
    let list = PRODUCTS.filter(FILTERS[activeFilter] || FILTERS.all);
    if (activeSort === "price-asc") {
      list = list.slice().sort(function (a, b) { return a.price - b.price; });
    } else if (activeSort === "price-desc") {
      list = list.slice().sort(function (a, b) { return b.price - a.price; });
    } else if (activeSort === "rating") {
      list = list.slice().sort(function (a, b) { return b.rating - a.rating; });
    }
    return list;
  }

  function render() {
    const list = currentProducts();
    grid.innerHTML = list.map(productCardHTML).join("");

    // Let the scroll-reveal script know about the fresh cards (ui.js).
    grid.querySelectorAll("[data-reveal]").forEach(observeReveal);

    if (countEl) {
      countEl.textContent = list.length + (list.length === 1 ? " scent" : " scents");
    }
    if (emptyEl) {
      emptyEl.hidden = list.length !== 0;
    }
  }

  function setFilter(name) {
    activeFilter = name;
    chips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.dataset.filter === name);
    });
    render();
  }

  /* ---------- events ---------- */

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setFilter(chip.dataset.filter);
      // Reflect the current filter in the URL (small SEO/UX nicety).
      const url = new URL(window.location.href);
      if (chip.dataset.filter === "all") url.searchParams.delete("filter");
      else url.searchParams.set("filter", chip.dataset.filter);
      history.replaceState(null, "", url);
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      activeSort = sortSelect.value;
      render();
    });
  }

  /* ---------- initial state ---------- */

  // Allow a ?filter=women style URL for links.
  const params = new URLSearchParams(window.location.search);
  const filterParam = params.get("filter");
  if (filterParam && FILTERS[filterParam]) {
    setFilter(filterParam);
  }

  // Legacy support: home page cards link to ?collection=forher etc.
  const collectionParam = params.get("collection");
  if (collectionParam && COLLECTION_TO_FILTER[collectionParam]) {
    setFilter(COLLECTION_TO_FILTER[collectionParam]);
  }

  // If no URL filter was present, start on "All", showing everything.
  if (grid.innerHTML === "") render();

  // Finally make sure "All" is never double-active after setFilter.
  if (!activeFilter || !document.querySelector(".chip[data-filter].is-active")) {
    setFilter("all");
  }
});