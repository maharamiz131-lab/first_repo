/* =====================================================================
   MAISON LUMIÈRE — product details page (product.js)
   ---------------------------------------------------------------------
   Only runs on product.html. The page reads which product to show from
   the URL (?id=ambre-celeste) and fills in all the details from the
   shared catalog (js/data.js). This keeps the page template identical
   for every product; only the contents change.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Which product are we showing?
  const id = new URLSearchParams(window.location.search).get("id");
  const product = getProduct(id);

  // 2. Unknown product? Show a helpful message instead.
  if (!product) {
    document.getElementById("productMain").innerHTML =
      '<div class="shop-empty">' +
      "<h3>This scent could not be found</h3>" +
      "<p>It may have been removed from the collection.</p>" +
      '<a class="btn btn--primary" href="shop.html">Browse the Collection</a>' +
      "</div>";
    return;
  }

  // 3. A tidy reference number like ML-001, based on catalog position.
  const ref =
    "ML-" + String(PRODUCTS.indexOf(product) + 1).padStart(3, "0");

  /* ---------- page metadata (SEO) ---------- */
  document.title = product.name + " | Maison Lumière";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", product.desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", product.name + " | Maison Lumière");
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", product.short);
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", productImage(product.id));

  // Structured data (JSON-LD) tells search engines this is a product.
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: productImage(product.id),
    description: product.desc,
    brand: { "@type": "Brand", name: "Maison Lumière" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: 128,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  });
  document.head.appendChild(script);

  /* ---------- gallery + details ---------- */
  const badge = product.badge
    ? '<span class="product-card__badge' +
      (product.badge === "Best Seller" ? " product-card__badge--gold" : "") +
      '">' + product.badge + "</span>"
    : "";

  document.getElementById("productMain").innerHTML =
    '<div class="product container">' +
    '<div class="product__gallery" data-reveal>' + badge +
    '<img src="' + productImage(product.id) +
    '" alt="' + product.name + " — " + product.short +
    '" width="600" height="750" fetchpriority="high">' +
    "</div>" +

    '<div class="product__info" data-reveal>' +
    '<nav class="product-breadcrumb" aria-label="Breadcrumb">' +
    '<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ' +
    '<span aria-current="page">' + product.name + "</span>" +
    "</nav>" +

    '<span class="eyebrow">' + collectionLabel(product.collection) + "</span>" +
    "<h1>" + product.name + "</h1>" +

    '<div class="product__rating-row">' +
    '<span class="stars">' + starsHTML(product.rating) + "</span>" +
    "<span>" + product.rating.toFixed(1) + " · 128 reviews</span>" +
    "</div>" +

    '<div class="product__price">' + formatPrice(product.price) + "</div>" +
    '<p class="product__desc">' + product.desc + "</p>" +

    '<div class="product__notes" role="list">' +
    '<div role="listitem"><span class="dot" aria-hidden="true"></span>' +
    "<div><strong>Top notes</strong><span>" + product.notes.top.join(", ") + "</span></div></div>" +
    '<div role="listitem"><span class="dot" aria-hidden="true"></span>' +
    "<div><strong>Heart notes</strong><span>" + product.notes.heart.join(", ") + "</span></div></div>" +
    '<div role="listitem"><span class="dot" aria-hidden="true"></span>' +
    "<div><strong>Base notes</strong><span>" + product.notes.base.join(", ") + "</span></div></div>" +
    "</div>" +

    '<div class="buy-row">' +
    '<div class="qty">' +
    '<button type="button" id="qtyMinus" aria-label="Decrease quantity">&minus;</button>' +
    '<input id="qtyInput" class="qty__value" type="number" value="1" min="1" max="99" ' +
    'style="width:2.6rem;border:0;background:transparent;font-weight:600;font-size:0.95rem" ' +
    'aria-label="Quantity">' +
    '<button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>' +
    "</div>" +
    '<button class="btn btn--primary btn--lg" type="button" id="addToCartBtn">' +
    "Add to Cart — " + formatPrice(product.price) + "</button>" +
    "</div>" +

    '<ul class="product__meta-list">' +
    "<li><strong>Reference</strong> — " + ref + "</li>" +
    "<li><strong>Size</strong> — " + product.size + " · also available in 100 ml</li>" +
    "<li><strong>Composition</strong> — 20% parfum concentration, alcohol denat., " +
    "aqua, fragrance</li>" +
    "<li><strong>Complimentary delivery</strong> — shipped worldwide, arrival in 2–5 days</li>" +
    "</ul>" +
    "</div>" +
    "</div>";

  // Wire up the reveal on this freshly injected content.
  document.querySelectorAll("#productMain [data-reveal]").forEach(observeReveal);

  /* ---------- quantity controls ---------- */
  const qtyInput = document.getElementById("qtyInput");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");

  const clampQty = function (value) {
    value = parseInt(value, 10);
    if (isNaN(value)) return 1;
    return Math.max(1, Math.min(99, value));
  };

  qtyMinus.addEventListener("click", function () {
    qtyInput.value = clampQty(qtyInput.value - 1);
  });
  qtyPlus.addEventListener("click", function () {
    qtyInput.value = clampQty(qtyInput.value + 1);
  });
  qtyInput.addEventListener("change", function () {
    qtyInput.value = clampQty(qtyInput.value);
  });

  /* ---------- add to cart (uses the chosen quantity) ---------- */
  document.getElementById("addToCartBtn").addEventListener("click", function () {
    const qty = clampQty(qtyInput.value);
    Cart.add(product.id, qty);
    showToast(product.name + " (" + qty + ") added to cart");
  });

  /* ---------- "You may also like" ---------- */
  const relatedGrid = document.getElementById("relatedGrid");
  if (relatedGrid) {
    // Prefer scents from the same collection, then fill with others.
    const others = PRODUCTS.filter(function (p) { return p.id !== product.id; });
    const sameCollection = others.filter(function (p) {
      return p.collection === product.collection;
    });
    const rest = others.filter(function (p) {
      return p.collection !== product.collection;
    });
    const related = sameCollection.concat(rest).slice(0, 3);
    relatedGrid.innerHTML = related.map(productCardHTML).join("");
    relatedGrid.querySelectorAll("[data-reveal]").forEach(observeReveal);
  }
});