# Maison Lumière — Luxury Perfume Website

A complete, premium perfume e-commerce site built with **plain HTML5, modern CSS3, and
vanilla JavaScript**. No frameworks, no build tools, no installation — it runs
directly in the browser.

---

## 🚀 How to run it

**Easiest way:** double-click `index.html` to open it in your browser. Everything
works from the file — cart, search, filters, animations.

**Better way (recommended):** a tiny local server. Open PowerShell in this folder
and run one of these:

```powershell
# Option A — using Node.js (if you have it installed)
npx serve .

# Option B — using Python (if you have it)
python -m http.server 8000

# Option C — using PHP (if you have it)
php -S localhost:8000
```

Then open <http://localhost:8000> in your browser.

> Tip: if you use Visual Studio Code, install the free **Live Server** extension and
> click "Go Live" — it does the same thing with one button.

---

## 📁 What's inside

```
my_project/
├── index.html       Home page (hero, featured, collections, story, showcase,
│                    fragrance notes, testimonials, newsletter)
├── shop.html        Shop page (filter + sort every product)
├── product.html     Product detail page (reads ?id= from the URL)
├── about.html       Brand story
├── contact.html     Contact info + form
├── css/
│   ├── style.css        All the styling (colors, layout, components)
│   └── responsive.css   Adjustments for tablets, laptops and desktops
├── js/
│   ├── data.js          Your product catalog — edit this to change products
│   ├── cart.js          The shopping cart (saved in the browser)
│   ├── ui.js            Shared behaviour (menu, search, animations, forms)
│   ├── main.js          Home-page logic
│   ├── shop.js          Shop-page logic
│   └── product.js       Product-page logic
├── images/              Placeholder product images (SVG)
└── README.md            This file
```

---

## 🎨 How to customise it

### Change products / prices / names — `js/data.js`

Every product on the site is one block in the `PRODUCTS` list. To add a product:

1. Copy one of the existing blocks (between `{ ... },`).
2. Change the `id` (a short name used in links — no spaces), `name`, `price`,
   `collection` (`women`, `men` or `unisex`), `badge` (`"Best Seller"`, `"New"`,
   or `null` for none), and the `notes`.
3. Add an image file named `images/product-<id>.svg` (see "Images" below).

Change the currency symbol on the line `const CURRENCY = "$";`.

### Change colors / fonts — `css/style.css`

All colors, fonts and spacing live at the very top in the `:root` block under
"Design tokens". For example, to make the gold more coppery, edit
`--color-gold: #b18a52;`. The change applies everywhere automatically.

### Images

The current images are lightweight **SVG placeholders** I generated so the site
looks finished without photos. To use real product photos later:

1. Save a photo per product into `images/`, e.g. `images/product-ambre-celeste.jpg`.
2. In `js/data.js` find the `productImage()` helper and point it at your files
   (e.g. return `"images/" + id + ".jpg"`).
3. Keep the same file name per product (`product-<id>.jpg`) and everything updates.

Use roughly square photos (4:5 works best). The code already prevents layout
shifts when images load.

### Brand name / text

The brand name "Maison Lumière" appears in the header and footer of every page.
Search the HTML files for it, or ask me to rename it site-wide for you.

---

## ✅ What already works

| Feature | Where |
| --- | --- |
| Add to cart, change quantity, remove | Every product card + product page |
| Cart saved between visits (localStorage) | Cart drawer (bag icon, top right) |
| Search across names, notes & collections | Magnifier icon, top right |
| Filter by collection / Best Sellers / New | Shop page chips |
| Sort by price or rating | Shop page dropdown |
| Product detail pages with fragrance notes | Click any product |
| Related-products suggestions | Product page ("You may also like") |
| Collection shortcuts from the home cards | Home → Collections |
| Smooth scroll-reveal animations | Everywhere |
| Mobile menu, focus ring, reduced-motion support | Everywhere |
| Newsletter & contact forms with friendly messages | Home + Contact |

---

## 🔌 What still needs a backend (and when)

The cart, search and filters are pure frontend and work today. Three things
genuinely need a server/company behind them. When you're ready:

1. **Checkout & payments** — the "Checkout" button currently shows a demo message.
   Connect a payment provider such as **Stripe Checkout** or **Shopify Payments**.
   Your cart is already stored in `localStorage` (`ml_cart_v1`), so sending those
   items to a checkout page is straightforward.

2. **Newsletter signup** — the form validates the email then shows a success
   message. To actually collect subscribers, plug in a service like
   **Mailchimp**, **Buttondown**, or **Formspree**.

3. **Contact form** — same situation. Services like **Formspree** or a small
   backend endpoint (e.g. **Netlify Functions**) can email you the messages.

The code is separated so that each of these can be added later without touching
the frontend design.

---

## ♿ Accessibility & performance notes

- Built mobile-first; animations respect `prefers-reduced-motion`.
- Keyboard navigable (visible focus rings, Escape closes panels, tab-trap inside
  menus), semantic HTML, alt text, labelled form fields.
- Scroll animations use `IntersectionObserver` instead of scroll listeners.
- Images carry `width`/`height` + `aspect-ratio` to avoid layout shift.
- No third-party scripts beyond Google Fonts (which has fast fallbacks if offline).