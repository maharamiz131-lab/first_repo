/* =====================================================================
   MAISON LUMIÈRE — shopping cart (cart.js)
   ---------------------------------------------------------------------
   The cart is stored in the browser's localStorage, so your items survive
   a page refresh or closing the tab. There is no server involved — this
   is 100% frontend.

   How to read this file:
     - `items` is simply a list of { id, qty } pairs.
     - Whenever the cart changes we call `save()` (to localStorage) and
       `render()` (to redraw the badges + drawer).
   ===================================================================== */

const CART_KEY = "ml_cart_v1";

const Cart = {
  items: [],

  /* ---------- state helpers ---------- */

  load() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      this.items = raw ? JSON.parse(raw) : [];
    } catch (err) {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem(CART_KEY, JSON.stringify(this.items));
  },

  totalQuantity() {
    return this.items.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  },

  subtotal() {
    return this.items.reduce(function (sum, item) {
      const product = getProduct(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  },

  /* ---------- mutations (each one saves + redraws) ---------- */

  /* Add a product to the cart (or increase its quantity). */
  add(id, qty) {
    qty = qty || 1;
    const existing = this.items.find(function (i) {
      return i.id === id;
    });
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      this.items.push({ id: id, qty: qty });
    }
    this.save();
    this.render();
    this.bumpBadge();
  },

  setQuantity(id, qty) {
    const item = this.items.find(function (i) {
      return i.id === id;
    });
    if (!item) return;
    qty = parseInt(qty, 10);
    if (isNaN(qty) || qty <= 0) {
      this.remove(id);
      return;
    }
    item.qty = Math.min(qty, 99);
    this.save();
    this.render();
  },

  remove(id) {
    this.items = this.items.filter(function (i) {
      return i.id !== id;
    });
    this.save();
    this.render();
  },

  /* ---------- UI ---------- */

  /* Draw the count badge on the header cart button. */
  upbadge() {
    const badge = document.getElementById("cartCount");
    if (!badge) return;
    const count = this.totalQuantity();
    badge.textContent = count;
    badge.classList.toggle("has-items", count > 0);
  },

  /* Small celebratory "pop" animation on the badge after adding. */
  bumpBadge() {
    const badge = document.getElementById("cartCount");
    if (!badge) return;
    badge.classList.remove("bump");
    // Force a reflow so the animation can restart.
    void badge.offsetWidth;
    badge.classList.add("bump");
  },

  /* Draw every item listed inside the cart drawer. */
  render() {
    const list = document.getElementById("cartItems");
    if (!list) return;

    const emptyMsg = document.getElementById("cartEmpty");
    const foot = document.getElementById("cartFoot");
    const totalEl = document.getElementById("cartTotal");

    const count = this.totalQuantity();
    this.upbadge();

    if (count === 0) {
      list.innerHTML = "";
      if (emptyMsg) emptyMsg.hidden = false;
      if (foot) foot.hidden = true;
      return;
    }

    if (emptyMsg) emptyMsg.hidden = true;
    if (foot) foot.hidden = false;
    if (totalEl) totalEl.textContent = formatPrice(this.subtotal());

    list.innerHTML = this.items
      .map(function (item) {
        const product = getProduct(item.id);
        if (!product) return ""; // product no longer exists — skip it
        return (
          '<article class="cart-item">' +
          '<img class="cart-item__img" src="' +
          productImage(item.id) +
          '" alt="" width="134" height="166" loading="lazy">' +
          '<div>' +
          '<div class="cart-item__name">' + product.name + "</div>" +
          '<div class="cart-item__note">' + collectionLabel(product.collection) +
          " · " + (product.size || "50 ml") + "</div>" +
          '<div class="cart-item__price">' + formatPrice(product.price) + "</div>" +
          '<div class="qty">' +
          '<button type="button" data-qty="down" data-id="' + product.id +
          '" aria-label="Decrease quantity of ' + product.name + '">&minus;</button>' +
          '<span class="qty__value">' + item.qty + "</span>" +
          '<button type="button" data-qty="up" data-id="' + product.id +
          '" aria-label="Increase quantity of ' + product.name + '">+</button>' +
          "</div>" +
          "</div>" +
          '<button class="cart-item__remove" type="button" data-remove="' +
          product.id + '" aria-label="Remove ' + product.name + ' from cart">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          "</button>" +
          "</article>"
        );
      })
      .join("");
  },

  /* ---------- open / close ---------- */

  open() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    const closeBtn = document.getElementById("cartClose");
    if (drawer) drawer.classList.add("is-open");
    if (overlay) overlay.classList.add("is-visible");
    document.body.classList.add("is-locked");
    if (closeBtn) closeBtn.focus();
  },

  close() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    if (drawer) drawer.classList.remove("is-open");
    if (overlay) overlay.classList.remove("is-visible");
    document.body.classList.remove("is-locked");
  },
};

/* =====================================================================
   Wire up the drawer UI (runs as soon as the page has parsed).
   ===================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  Cart.load();
  Cart.render();

  // Open the drawer from the header cart button.
  const openBtn = document.getElementById("cartOpen");
  if (openBtn) {
    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      Cart.open();
    });
  }

  // Close via the close button, the backdrop, or the top "continue" link.
  const closeBtn = document.getElementById("cartClose");
  if (closeBtn) closeBtn.addEventListener("click", Cart.close.bind(Cart));

  const overlay = document.getElementById("cartOverlay");
  if (overlay) {
    overlay.addEventListener("click", Cart.close.bind(Cart));
  }

  // Clicking anywhere inside the drawer updates quantity or removes items.
  const drawer = document.getElementById("cartDrawer");
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      const up = e.target.closest("[data-qty='up']");
      const down = e.target.closest("[data-qty='down']");
      const remove = e.target.closest("[data-remove]");

      if (up) {
        const item = Cart.items.find(function (i) {
          return i.id === up.dataset.id;
        });
        if (item) Cart.setQuantity(item.id, item.qty + 1);
      } else if (down) {
        const item = Cart.items.find(function (i) {
          return i.id === down.dataset.id;
        });
        if (item) Cart.setQuantity(item.id, item.qty - 1);
      } else if (remove) {
        Cart.remove(remove.dataset.remove);
      }
    });
  }

  // Checkout is intentionally a demo — a real payment service comes later.
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      showToast("Checkout is a demo. A payment provider can be connected later.");
    });
  }
});

// Lock background scrolling while a panel is open (see body.is-locked in CSS).
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    const drawer = document.getElementById("cartDrawer");
    if (drawer && drawer.classList.contains("is-open")) {
      Cart.close();
      const openBtn = document.getElementById("cartOpen");
      if (openBtn) openBtn.focus();
    }
  }
});