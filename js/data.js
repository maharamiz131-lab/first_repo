/* =====================================================================
   MAISON LUMIÈRE — product catalog (data.js)
   ---------------------------------------------------------------------
   This file is your "product database". Every product shown anywhere on
   the site is described here as one object. To add a product, copy one
   of the existing blocks, change the values, and give it a new unique
   `id`. To edit a price, name or description, change it here and it
   updates on every page automatically.
   ===================================================================== */

/* Change this line if you want a different currency symbol. */
const CURRENCY = "$";

/* List of all products. The order here is the order they appear on
   the shop page (the "Featured/Default" sort). */
const PRODUCTS = [
  {
    id: "ambre-celeste",              // unique name, used in URLs and images
    name: "Ambre Céleste",
    collection: "unisex",             // women | men | unisex
    price: 189,
    rating: 4.9,
    badge: "Best Seller",             // "Best Seller" | "New" | null
    size: "50 ml",
    short: "A warm, luminous amber wrapped in soft vanilla and rare sandalwood.",
    desc:
      "Our signature creation. Golden amber meets velvety vanilla and the calm " +
      "of Mysore sandalwood, unfolding like light through smoked glass. Ambre " +
      "Céleste lingers close to the skin, quiet by day and radiant by evening.",
    notes: {
      top: ["Bergamot", "Pink Pepper", "Cinnamon"],
      heart: ["Amber", "Jasmine", "Orris"],
      base: ["Sandalwood", "Vanilla", "Vetiver"],
    },
  },
  {
    id: "rose-doree",
    name: "Rose Dorée",
    collection: "women",
    price: 165,
    rating: 4.8,
    badge: "Best Seller",
    size: "50 ml",
    short: "Damask rose gilded with lychee, peony and a whisper of cashmere wood.",
    desc:
      "A modern interpretation of the classic rose. Dewy lychee and pear lift " +
      "the famous Damask rose, while white musk and cashmere wood give it a " +
      "soft, luminous finish — elegant without ever being loud.",
    notes: {
      top: ["Lychee", "Pear", "Bergamot"],
      heart: ["Damask Rose", "Peony", "Magnolia"],
      base: ["White Musk", "Cedarwood", "Cashmere Wood"],
    },
  },
  {
    id: "oud-noir",
    name: "Oud Noir",
    collection: "men",
    price: 220,
    rating: 4.9,
    badge: "Best Seller",
    size: "50 ml",
    short: "A dark, smoky oud deepened by leather, saffron and aged amber.",
    desc:
      "For those drawn to the shadow side of scent. Smoked oud and supple " +
      "leather meet saffron and black pepper, resting on a bed of vetiver and " +
      "smoldering amber. Intense, magnetic, unforgettable.",
    notes: {
      top: ["Saffron", "Black Pepper", "Bergamot"],
      heart: ["Oud", "Leather", "Patchouli"],
      base: ["Amber", "Vetiver", "Smoke"],
    },
  },
  {
    id: "santal-reve",
    name: "Santal Rêve",
    collection: "unisex",
    price: 155,
    rating: 4.7,
    badge: null,
    size: "50 ml",
    short: "Creamy sandalwood and cardamom, calm and quietly addictive.",
    desc:
      "A study in restraint. Creamy sandalwood is warmed by green cardamom, " +
      "fresh fig and a touch of iris, then settled on tonka and white musk. " +
      "The scent of a slow afternoon in sunlit wood.",
    notes: {
      top: ["Cardamom", "Fig", "Neroli"],
      heart: ["Sandalwood", "Iris", "Milk Accord"],
      base: ["Tonka Bean", "Cedarwood", "White Musk"],
    },
  },
  {
    id: "fleur-de-minuit",
    name: "Fleur de Minuit",
    collection: "women",
    price: 175,
    rating: 4.8,
    badge: null,
    size: "50 ml",
    short: "Night-blooming jasmine wrapped in tuberose and cool violet leaf.",
    desc:
      "The garden after midnight. Intoxicating night jasmine and creamy " +
      "tuberose bloom against a cool veil of violet leaf and blackcurrant. " +
      "Romantic, heady and secretly powerful.",
    notes: {
      top: ["Violet Leaf", "Blackcurrant"],
      heart: ["Night-Blooming Jasmine", "Tuberose"],
      base: ["Vanilla Orchid", "White Musk", "Sandalwood"],
    },
  },
  {
    id: "bois-sauvage",
    name: "Bois Sauvage",
    collection: "men",
    price: 170,
    rating: 4.6,
    badge: "New",
    size: "50 ml",
    short: "A forest of cedar, cypress and sage — fresh, green, untamed.",
    desc:
      "Crackling green and deeply woody, Bois Sauvage walks a ridge of cypress " +
      "and juniper before descending into mossy oak and vetiver. The outdoors, " +
      "distilled with striking clarity.",
    notes: {
      top: ["Cypress", "Juniper", "Bergamot"],
      heart: ["Cedarwood", "Sage", "Lavender"],
      base: ["Oakmoss", "Vetiver", "Amber"],
    },
  },
  {
    id: "jasmin-dor",
    name: "Jasmin d'Or",
    collection: "women",
    price: 160,
    rating: 4.7,
    badge: "New",
    size: "50 ml",
    short: "Golden jasmine brightened by mandarin and a base of white amber.",
    desc:
      "Sunlit and opulent. Jasmine grandiflorum gleams over crisp mandarin and " +
      "pear blossom, melting into white amber and velvety sandalwood. A golden " +
      "hour you can wear.",
    notes: {
      top: ["Mandarin", "Pear Blossom"],
      heart: ["Jasmine Grandiflorum", "Ylang-Ylang"],
      base: ["White Amber", "White Musk", "Sandalwood"],
    },
  },
  {
    id: "cuir-imperial",
    name: "Cuir Impérial",
    collection: "men",
    price: 210,
    rating: 4.8,
    badge: null,
    size: "50 ml",
    short: "Polished leather with rum, tobacco leaf and warm balsamic birch.",
    desc:
      "A leather of black riding boots and old club chairs. Suede and tobacco " +
      "are stitched with rum and cardamom over warm birch and myrrh — luxurious, " +
      "authoritative, and impeccably tailored.",
    notes: {
      top: ["Cardamom", "Rum", "Bergamot"],
      heart: ["Leather", "Suede", "Tobacco Leaf"],
      base: ["Birch", "Vanilla", "Myrrh"],
    },
  },
  {
    id: "nuit-divoire",
    name: "Nuit d'Ivoire",
    collection: "unisex",
    price: 195,
    rating: 4.8,
    badge: "New",
    size: "50 ml",
    short: "Sparkling aldehydes over orris and cashmeran — pale light in the dark.",
    desc:
      "Our modern chypre. Crystal aldehydes shimmer above powdered orris and " +
      "fig leaf, gliding into cashmeran and ambrette seed. Graceful, minimal, " +
      "iridescent — like moonlight on marble.",
    notes: {
      top: ["Sparkling Aldehydes", "Iris", "Bergamot"],
      heart: ["Orris Butter", "Fig Leaf", "White Pepper"],
      base: ["Cashmeran", "White Musk", "Ambrette Seed"],
    },
  },
];

/* ---------------------------------------------------------------------
   Small helper functions used across pages
   --------------------------------------------------------------------- */

/* Find one product by its id (returns undefined if not found). */
function getProduct(id) {
  return PRODUCTS.find(function (p) {
    return p.id === id;
  });
}

/* Turn a number like 189 into a nicely formatted price: "$189". */
function formatPrice(value) {
  return CURRENCY + value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/* The image file that belongs to a product. To use real photos, just
   replace these SVG files with .jpg/.webp files and update this line. */
function productImage(id) {
  return "images/product-" + id + ".svg";
}

/* Convert a collection id into a pretty label for display. */
function collectionLabel(id) {
  const labels = {
    women: "For Her",
    men: "For Him",
    unisex: "Unisex",
  };
  return labels[id] || "Collection";
}

/* Build the HTML for a 5-star rating display (SVG stars).
   Targets in the 100-char line on desktop layouts. */
function starsHTML(rating) {
  let html = "";
  for (let i = 1; i <= 5; i += 1) {
    const filled = i <= Math.round(rating);
    html +=
      '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 2l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.2l1.3-6.6L2.5 9l6.6-.8L12 2z" ' +
      "fill=\"" +
      (filled ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="1.4"/>' +
      "</svg>";
  }
  return html;
}