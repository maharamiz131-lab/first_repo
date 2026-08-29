/* =====================================================================
   MAISON LUMIÈRE — home page (main.js)
   ---------------------------------------------------------------------
   Only runs on index.html. Jobs:
     - draw the "Maison Selection" featured product grid
     - draw the featured product showcase (Ambre Céleste)
     - fill in product counts on the collection cards
     - wire up every "Add to cart" button
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Maison Selection (featured grid) ---------- */
  const grid = document.getElementById("featuredGrid");
  if (grid) {
    const featured = ["ambre-celeste", "rose-doree", "oud-noir", "nuit-divoire"];
    const cards = featured
      .map(getProduct)
      .filter(Boolean)
      .map(productCardHTML)
      .join("");
    grid.innerHTML = cards;
    grid.querySelectorAll("[data-reveal]").forEach(observeReveal);
  }

  /* ---------- Featured product showcase ---------- */
  const heroProduct = getProduct("ambre-celeste");
  const showcase = document.getElementById("featuredProduct");
  if (heroProduct && showcase) {
    showcase.innerHTML =
      '<div class="featured__media" data-reveal>' +
      '<span class="featured__badge">Signature</span>' +
      '<a href="product.html?id=' + heroProduct.id + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + productImage(heroProduct.id) + '" alt="' +
      heroProduct.name + " — " + heroProduct.short +
      '" width="600" height="750" loading="lazy">' +
      "</a>" +
      "</div>" +
      '<div class="featured__details" data-reveal>' +
      '<span class="eyebrow eyebrow--on-dark">Icon of the Maison</span>' +
      "<h2>" + heroProduct.name + "</h2>" +
      "<p class='lead'>" + heroProduct.desc + "</p>" +
      "<ul class='featured__notes'>" +
      '<li><span class="dot" aria-hidden="true"></span><span><strong style="display:block;font-size:0.72rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--color-gold-soft)">Top</strong>' +
      heroProduct.notes.top.join(", ") + "</span></li>" +
      '<li><span class="dot" aria-hidden="true"></span><span><strong style="display:block;font-size:0.72rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--color-gold-soft)">Heart</strong>' +
      heroProduct.notes.heart.join(", ") + "</span></li>" +
      '<li><span class="dot" aria-hidden="true"></span><span><strong style="display:block;font-size:0.72rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--color-gold-soft)">Base</strong>' +
      heroProduct.notes.base.join(", ") + "</span></li>" +
      "</ul>" +
      '<div class="featured__price-row">' +
      '<span class="featured__price">' + formatPrice(heroProduct.price) + "</span>" +
      '<span style="font-size:0.8rem;color:rgba(255,253,248,0.6)">' +
      heroProduct.size + " eau de parfum</span>" +
      "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem">' +
      '<button class="btn btn--gold" type="button" data-add="' +
      heroProduct.id + '">Add to Cart</button>' +
      '<a class="btn btn--on-dark" href="product.html?id=' +
      heroProduct.id + '">Discover</a>' +
      "</div>" +
      "</div>";
    showcase.querySelectorAll("[data-reveal]").forEach(observeReveal);
  }

  /* ---------- Collection counts ---------- */
  document.querySelectorAll("[data-collection-count]").forEach(function (el) {
    const id = el.dataset.collectionCount;
    let count = 0;
    if (id === "icons") {
      count = PRODUCTS.filter(function (p) { return p.badge === "Best Seller"; }).length;
    } else {
      count = PRODUCTS.filter(function (p) { return p.collection === id; }).length;
    }
    el.textContent = count + " fragrances";
  });
});