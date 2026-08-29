/* =====================================================================
   MAISON LUMIÈRE — shared UI behaviour (ui.js)
   ---------------------------------------------------------------------
   This file is loaded on every page and powers:
     - the fixed header (gains a background once you scroll)
     - the opening/closing overlay panels (mobile menu + search)
     - the elegant "reveal on scroll" animations
     - the little toast messages ("Added to cart")
     - the forms (newsletter + contact) with friendly success messages
     - highlighting the current page in the navigation
   ===================================================================== */

/* ---------------------------------------------------------------------
   TOAST — a small message that appears at the bottom of the screen.
   --------------------------------------------------------------------- */
function showToast(message) {
  const region = document.getElementById("toastRegion");
  if (!region) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' +
    "<span>" + message + "</span>";

  region.appendChild(toast);
  requestAnimationFrame(function () {
    toast.classList.add("is-visible");
  });

  // Slide the message away, then remove it from the page entirely.
  window.setTimeout(function () {
    toast.classList.remove("is-visible");
    window.setTimeout(function () {
      toast.remove();
    }, 450);
  }, 2600);
}

/* ---------------------------------------------------------------------
   HEADER — add a solid background once the page is scrolled.
   --------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  let ticking = false;
  function update() {
    header.classList.toggle("is-solid", window.scrollY > 10);
    ticking = false;
  }
  // Wait for the next paint before doing work (keeps scrolling smooth).
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

/* ---------------------------------------------------------------------
   MOBILE MENU — full-screen navigation overlay.
   Modes: open via hamburger, close via X or Escape or a link tap.
   --------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const closeBtn = document.getElementById("mobileNavClose");
  const menu = document.getElementById("mobileNav");
  if (!toggle || !menu) return;

  function open() {
    menu.classList.add("is-open");
    document.body.classList.add("is-locked"); // lock page scroll
    if (closeBtn) closeBtn.focus();
  }
  function close(returnFocus) {
    menu.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    menu.classList.contains("is-open") ? close(true) : open();
  });
  if (closeBtn) closeBtn.addEventListener("click", function () { close(true); });

  // Wherever you click the menu itself that isn't a link, treat as close
  menu.addEventListener("click", function (e) {
    if (!e.target.closest("a, button, input")) close(true);
  });
  // Follow a link and close the menu at the same time.
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { close(); });
  });

  // Trap the Tab key inside the menu so focus can't escape into the page.
  menu.addEventListener("keydown", function (e) {
    if (e.key === "Tab") trapFocus(menu, e);
  });
}

/* ---------------------------------------------------------------------
   SEARCH OVERLAY — a fast, full-page search that filters the catalog.
   --------------------------------------------------------------------- */
function initSearch() {
  const openBtn = document.getElementById("searchOpen");
  const closeBtn = document.getElementById("searchClose");
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  const mobileSearch = document.getElementById("mobileSearchInput");
  if (!overlay || !input || !results) return;

  let activeResult = null; // the <a> currently highlighted

  function open() {
    overlay.classList.add("is-open");
    document.body.classList.add("is-locked");
    input.value = "";
    results.innerHTML = "<p class='search-empty'>Type to search the collection…</p>";
    activeResult = null;
    input.focus();
  }
  function close(returnFocus) {
    overlay.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (returnFocus && openBtn) openBtn.focus();
  }
  function runSearch(query) {
    query = query.trim().toLowerCase();
    if (!query) {
      results.innerHTML = "<p class='search-empty'>Type to search the collection…</p>";
      activeResult = null;
      return;
    }

    // Search across names, descriptions and fragrance notes.
    const matches = PRODUCTS.filter(function (p) {
      const haystack = [
        p.name,
        p.short,
        p.desc,
        p.collection,
        collectionLabel(p.collection),
        (p.badge || ""),
      ]
        .concat(p.notes.top, p.notes.heart, p.notes.base)
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    if (matches.length === 0) {
      results.innerHTML =
        "<p class='search-empty'>No scents found for &ldquo;" +
        query + "&rdquo;. Try another word.</p>";
      activeResult = null;
      return;
    }

    results.innerHTML = matches
      .slice(0, 6)
      .map(function (p) {
        return (
          '<a class="search-result" href="product.html?id=' + p.id + '">' +
          '<img class="search-result__img" src="' + productImage(p.id) +
          '" alt="" width="109" height="134" loading="lazy">' +
          "<div>" +
          '<div class="search-result__name">' + p.name + "</div>" +
          '<div class="search-result__meta">' +
          collectionLabel(p.collection) + " · " + formatPrice(p.price) +
          "</div>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");

    activeResult = results.querySelector("a");
  }

  openBtn.addEventListener("click", function (e) { e.preventDefault(); open(); });
  if (closeBtn) closeBtn.addEventListener("click", function () { close(true); });

  // Clicking the translucent area around the panel also closes it.
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) close(true);
  });

  input.addEventListener("input", function () {
    runSearch(input.value);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && activeResult) {
      e.preventDefault();
      window.location.href = activeResult.href;
    }
    if (e.key === "Tab") trapFocus(overlay, e);
    if (e.key === "Escape") close(true);
  });

  // On phones, tapping the search box in the mobile menu jumps you
  // straight into this same overlay (it has one shared search input).
  if (mobileSearch) {
    mobileSearch.addEventListener("focus", function () {
      input.value = mobileSearch.value;
      open();
    });
  }
}

/* ---------------------------------------------------------------------
   FOCUS TRAP — keeps Tab key movement inside an open panel.
   Used by the full-screen menus above. Returns focus to the first
   focusable element instead of letting it escape into the page behind.
   --------------------------------------------------------------------- */
function trapFocus(root, e) {
  const focusables = root.querySelectorAll(
    'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------------------------------------------------------------------
   REVEAL ON SCROLL — subtle fade-up as sections enter the viewport.
   Uses IntersectionObserver (the modern, efficient browser tool for
   "did this element become visible?") instead of scroll listeners.

   `observeReveal(el)` can be called after JavaScript has added new
   elements to the page (e.g. product cards) so they animate too.
   --------------------------------------------------------------------- */
let revealObserver = null;
let revealDisabled = false;

function observeReveal(el) {
  if (el.classList.contains("is-visible")) return;
  if (revealDisabled || !revealObserver) {
    el.classList.add("is-visible"); // reduced motion / old browser → just show
    return;
  }
  revealObserver.observe(el);
}

function initReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (elements.length === 0) return;

  // Respect visitors who prefer reduced motion: show everything instantly.
  const prefersReduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealDisabled = true;
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
  );

  elements.forEach(observeReveal);
}

/* ---------------------------------------------------------------------
   FORMS — simple client-side forms with a success message.
   (No server is contacted; see README for connecting a real backend.)
   --------------------------------------------------------------------- */
function initForms() {
  const form = document.getElementById("newsletterForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]');
      const error = document.getElementById("newsletterError");
      if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
        if (error) error.textContent = "Please enter a valid email address.";
        email.focus();
        return;
      }
      if (error) error.textContent = "";
      form.hidden = true;
      const done = document.getElementById("newsletterSuccess");
      if (done) done.hidden = false;
      showToast("Welcome to the Maison. Check your inbox.");
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      // Each field with data-validate needs a non-empty value.
      let valid = true;
      contactForm.querySelectorAll("[data-validate]").forEach(function (field) {
        const group = field.closest(".form-group");
        const msg = group ? group.querySelector(".form-error") : null;
        if (field.value.trim() === "") {
          valid = false;
          if (msg) msg.textContent = "This field is required.";
          field.setAttribute("aria-invalid", "true");
        } else if (msg) {
          msg.textContent = "";
          field.removeAttribute("aria-invalid");
        }
      });

      const email = contactForm.querySelector('input[type="email"]');
      if (email && !/^\S+@\S+\.\S+$/.test(email.value)) {
        valid = false;
        const msg = email.closest(".form-group")?.querySelector(".form-error");
        if (msg) msg.textContent = "Please enter a valid email address.";
        email.focus();
      }

      if (!valid) {
        showToast("Please complete the highlighted fields.");
        return;
      }

      contactForm.hidden = true;
      const done = document.getElementById("contactSuccess");
      if (done) done.hidden = false;
    });
  }
}

/* ---------------------------------------------------------------------
   PRODUCT CARD — the reusable card used on the home + shop pages.
   --------------------------------------------------------------------- */
function productCardHTML(product) {
  const badge = product.badge
    ? '<span class="product-card__badge' +
      (product.badge === "Best Seller" ? " product-card__badge--gold" : "") +
      '">' + product.badge + "</span>"
    : "";

  return (
    '<article class="product-card" data-reveal>' +
    '<div class="product-card__media">' +
    badge +
    '<a href="product.html?id=' + product.id + '" tabindex="-1" aria-hidden="true">' +
    '<img src="' + productImage(product.id) + '" alt="' +
    product.name + " — " + product.short + '" width="600" height="750" loading="lazy">' +
    "</a>" +
    "</div>" +
    '<div class="product-card__body">' +
    '<span class="product-card__collection">' + collectionLabel(product.collection) + "</span>" +
    '<h3 class="product-card__name"><a href="product.html?id=' + product.id + '">' +
    product.name + "</a></h3>" +
    '<p class="product-card__desc">' + product.short + "</p>" +
    '<div class="product-card__meta">' +
    '<span class="product-card__price">' + formatPrice(product.price) + "</span>" +
    '<span class="stars" aria-label="Rated ' + product.rating + " out of 5\" " +
    "style=\"display:inline-flex;gap:0.15rem;color:var(--color-gold)\">" +
    starsHTML(product.rating) + "</span>" +
    "</div>" +
    '<div class="product-card__actions">' +
    '<button class="btn btn--primary" type="button" data-add="' +
    product.id + '">Add to Cart</button>' +
    '<a class="btn btn--outline" href="product.html?id=' +
    product.id + '">View</a>' +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

/* ---------------------------------------------------------------------
   ACTIVE NAV LINK — highlight the page you are currently on.
   --------------------------------------------------------------------- */
function initActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav__link, .mobile-nav__link").forEach(function (a) {
    const href = a.getAttribute("href") || "";
    // A link with "#..." points to a section on another page, so it is
    // never the "current page" link. Compare the rest against this page.
    if (href.indexOf("#") === -1 && href.split(/[?#]/)[0] === current) {
      a.classList.add("is-active");
    }
  });
}

/* ---------------------------------------------------------------------
   ADD TO CART (delegated) — one listener for every "Add to cart"
   button site-wide. Any element with data-add="<product-id>" triggers
   an add. Event delegation means we never attach a listener per button,
   even for cards that are drawn by JavaScript after page load.
   --------------------------------------------------------------------- */
document.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const product = getProduct(btn.dataset.add);
  if (!product) return;
  Cart.add(product.id, 1);
  showToast(product.name + " added to cart");
});

/* ---------------------------------------------------------------------
   GLOBAL KEYS — close any open panel when the user presses Escape.
   (The cart's Escape handler lives in cart.js.)
   --------------------------------------------------------------------- */
function initGlobalKeys() {
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;

    const search = document.getElementById("searchOverlay");
    const menu = document.getElementById("mobileNav");
    const searchOpen = document.getElementById("searchOpen");
    const navToggle = document.getElementById("navToggle");

    if (search && search.classList.contains("is-open")) {
      search.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      if (searchOpen) searchOpen.focus();
    } else if (menu && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      if (navToggle) navToggle.focus();
    }
  });
}

/* ---------------------------------------------------------------------
   START EVERYTHING once the HTML has been parsed.
   --------------------------------------------------------------------- */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

function init() {
  initHeader();
  initMobileNav();
  initSearch();
  initReveal();
  initForms();
  initActiveNav();
  initGlobalKeys();
}