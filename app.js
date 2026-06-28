/* ==========================================================================
   KOZO Premium Minimalist Application Logic
   ========================================================================== */

// 1. Mock Database
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Terracotta Trench Coat",
    price: 189.00,
    oldPrice: 245.00,
    category: "women",
    rating: 4.8,
    reviewsCount: 37,
    badge: "Sale",
    images: ["images/cat_women.jpg", "images/hero_lifestyle.jpg"],
    colors: [
      { name: "Terracotta", code: "#b85a3c" },
      { name: "Charcoal", code: "#2c2c2c" },
      { name: "Sand", code: "#e5d3b3" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "An elegant, lightweight trench coat featuring a relaxed double-breasted silhouette, tailored collar, and adjustable waist belt. Engineered from weather-resistant premium cotton blend, it provides the perfect balance of form and function for transitional seasons.",
    details: {
      fabric: "65% Organic Cotton, 35% Recycled Polyester",
      care: "Dry clean only. Warm iron if needed.",
      shipping: "Free standard shipping on orders over $150. Returns accepted within 30 days."
    }
  },
  {
    id: 2,
    name: "Unstructured Wool-Blend Blazer",
    price: 210.00,
    category: "men",
    rating: 4.9,
    reviewsCount: 24,
    badge: "New",
    images: ["images/cat_men.jpg", "images/cat_essentials.jpg"],
    colors: [
      { name: "Light Gray", code: "#d9d9d9" },
      { name: "Charcoal", code: "#2c2c2c" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "Designed for a modern relaxed fit, this unstructured blazer is crafted from a premium lightweight wool blend. Unlined for natural drape and breathability, it features patch pockets and soft shoulders, transitioning effortlessly from casual to formal wear.",
    details: {
      fabric: "55% Merino Wool, 45% Organic Cotton",
      care: "Dry clean recommended. Iron on low heat.",
      shipping: "Ships in 1-2 business days. Return shipping is free."
    }
  },
  {
    id: 3,
    name: "Oversized Supima Cotton Tee",
    price: 45.00,
    category: "oversized",
    rating: 4.7,
    reviewsCount: 89,
    badge: "Essential",
    images: ["images/cat_essentials.jpg", "images/cat_men.jpg"],
    colors: [
      { name: "Sand", code: "#e5d3b3" },
      { name: "Terracotta", code: "#b85a3c" },
      { name: "Charcoal", code: "#2c2c2c" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Constructed from 100% extra-long staple Supima cotton, this tee offers exceptional softness, durability, and color retention. Featuring a dropped shoulder design, a thick ribbed crewneck, and a clean structured boxy fit.",
    details: {
      fabric: "100% Supima Cotton",
      care: "Machine wash cold with like colors. Tumble dry low.",
      shipping: "Ships standard or express. Easy self-service returns."
    }
  },
  {
    id: 4,
    name: "Ribbed Knit Midi Wrap Dress",
    price: 135.00,
    category: "women",
    rating: 4.6,
    reviewsCount: 42,
    badge: "",
    images: ["images/cat_women.jpg", "images/hero_lifestyle.jpg"],
    colors: [
      { name: "Terracotta", code: "#b85a3c" },
      { name: "Charcoal", code: "#2c2c2c" }
    ],
    sizes: ["XS", "S", "M", "L"],
    description: "A flattering midi wrap dress tailored in a premium ribbed knit fabric. Designed with an adjustable waist tie, a subtle V-neckline, and side slits that add movement. Combines cozy, everyday comfort with sophisticated minimalism.",
    details: {
      fabric: "80% Lenzing Ecovero Viscose, 20% Nylon",
      care: "Hand wash cold. Lay flat to dry. Do not hang.",
      shipping: "Free standard shipping. Standard delivery 3-5 days."
    }
  },
  {
    id: 5,
    name: "Tailored Linen Pleated Trousers",
    price: 115.00,
    category: "men",
    rating: 4.5,
    reviewsCount: 19,
    badge: "",
    images: ["images/cat_men.jpg", "images/cat_essentials.jpg"],
    colors: [
      { name: "Sand", code: "#e5d3b3" },
      { name: "Charcoal", code: "#2c2c2c" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    description: "Refining high-summer tailoring, these pleated trousers are made from breathable organic Belgian linen. Styled with a mid-rise, single front pleats, and button-through back pockets. Pre-washed for a soft finish and lived-in charm.",
    details: {
      fabric: "100% Organic Linen",
      care: "Machine wash delicate or dry clean. Hang dry.",
      shipping: "Fast shipping available. Return within 30 days."
    }
  },
  {
    id: 6,
    name: "Organic Cotton Ribbed Sweater",
    price: 95.00,
    oldPrice: 120.00,
    category: "essentials",
    rating: 4.8,
    reviewsCount: 56,
    badge: "Sale",
    images: ["images/cat_essentials.jpg", "images/hero_lifestyle.jpg"],
    colors: [
      { name: "Charcoal", code: "#2c2c2c" },
      { name: "Sand", code: "#e5d3b3" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "A heavy-weight ribbed knit sweater crafted from certified organic cotton yarns. Features a robust half-cardigan stitch pattern, a comfortable crew collar, and elasticated ribbed hems. Excellent for layered warmth.",
    details: {
      fabric: "100% Certified Organic Cotton",
      care: "Machine wash cold inside out. Reshape while damp and dry flat.",
      shipping: "Ships in biodegradable packaging. Easy returns."
    }
  }
];

const REVIEWS = [
  { author: "Evelyn K.", text: "The Terracotta Trench Coat is absolutely breathtaking. The fit is clean, the material feels highly premium, and it has already garnered me several compliments.", rating: 5 },
  { author: "Liam M.", text: "Exceptional quality. KOZO's minimal style matches perfectly with my wardrobe. The Unstructured Blazer is breathable, well-cut, and worth every dollar.", rating: 5 },
  { author: "Sofia R.", text: "Very impressed with the customer service and prompt shipping. The Supima Tee feels ultra-soft and maintains its shape even after multiple washes.", rating: 5 }
];

// 2. Global State
let state = {
  cart: JSON.parse(localStorage.getItem("kozo_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("kozo_wishlist")) || [],
  recentlyViewed: JSON.parse(localStorage.getItem("kozo_recently_viewed")) || [],
  activeFilters: {
    category: [],
    size: [],
    color: [],
    price: "",
    stock: false
  },
  currentSort: "popularity",
  gridView: 4,
  searchQuery: ""
};

// State Helper Functions
function saveCart() {
  localStorage.setItem("kozo_cart", JSON.stringify(state.cart));
  updateHeaderBadges();
}

function saveWishlist() {
  localStorage.setItem("kozo_wishlist", JSON.stringify(state.wishlist));
  updateHeaderBadges();
}

function saveRecentlyViewed() {
  localStorage.setItem("kozo_recently_viewed", JSON.stringify(state.recentlyViewed));
}

// 3. UI Helpers
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <div>${message}</div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s reverse forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function updateHeaderBadges() {
  const cartBadge = document.querySelector("#cart-btn .badge");
  const wishlistBadge = document.querySelector("#wishlist-btn .badge");
  
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartBadge) {
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? "flex" : "none";
  }
  
  const totalWish = state.wishlist.length;
  if (wishlistBadge) {
    wishlistBadge.textContent = totalWish;
    wishlistBadge.style.display = totalWish > 0 ? "flex" : "none";
  }
}

// Cart Actions
function addToCart(productId, colorName, sizeName, qty = 1, showFeedback = true) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = state.cart.findIndex(
    item => item.id === productId && item.color === colorName && item.size === sizeName
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].qty += qty;
  } else {
    state.cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: colorName,
      size: sizeName,
      qty: qty
    });
  }
  saveCart();
  renderCartDrawer();
  if (showFeedback) {
    showToast(`Added ${product.name} (${sizeName}) to cart`);
  }
}

function updateCartQty(index, change) {
  state.cart[index].qty += change;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCartDrawer();
  // If we are currently on the Cart Page view, re-render it
  if (window.location.hash === "#/cart") {
    renderCartPageView();
  }
}

function removeFromCart(index) {
  const name = state.cart[index].name;
  state.cart.splice(index, 1);
  saveCart();
  renderCartDrawer();
  showToast(`Removed ${name} from cart`);
  if (window.location.hash === "#/cart") {
    renderCartPageView();
  }
}

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`Removed ${product.name} from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Added ${product.name} to wishlist`, "accent");
  }
  saveWishlist();
  
  // Re-render currently active views that depend on wishlist
  const hash = window.location.hash;
  if (hash === "#/wishlist") {
    renderWishlistView();
  } else if (hash === "#/shop" || hash === "" || hash === "#/") {
    updateProductCardWishlistButtons();
  }
}

function updateProductCardWishlistButtons() {
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    const id = parseInt(btn.dataset.id);
    if (state.wishlist.includes(id)) {
      btn.classList.add("active");
      btn.innerHTML = `<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    } else {
      btn.classList.remove("active");
      btn.innerHTML = `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`;
    }
  });
}

function addToRecentlyViewed(productId) {
  state.recentlyViewed = state.recentlyViewed.filter(id => id !== productId);
  state.recentlyViewed.unshift(productId);
  if (state.recentlyViewed.length > 4) {
    state.recentlyViewed.pop();
  }
  saveRecentlyViewed();
}

// 4. Views Rendering Engine
const MainContent = document.getElementById("main-content");

function navigateTo(hash) {
  window.location.hash = hash;
}

// Global Router
function handleRoute() {
  const hash = window.location.hash || "#/";
  
  // Close any drawers or modals
  closeCartDrawer();
  closeQuickViewModal();
  document.getElementById("mobile-nav-drawer")?.classList.remove("open");
  
  MainContent.innerHTML = "";
  MainContent.className = "main-content fade-in-view";
  window.scrollTo(0, 0);

  if (hash === "#/" || hash === "#") {
    renderHomeView();
  } else if (hash === "#/shop") {
    renderShopView();
  } else if (hash.startsWith("#/product/")) {
    const id = parseInt(hash.replace("#/product/", ""));
    renderProductDetailView(id);
  } else if (hash === "#/wishlist") {
    renderWishlistView();
  } else if (hash === "#/cart") {
    renderCartPageView();
  } else if (hash === "#/checkout") {
    renderCheckoutView();
  } else if (hash === "#/about") {
    renderStaticPageView("About KOZO", getAboutMarkup());
  } else if (hash === "#/contact") {
    renderStaticPageView("Contact Us", getContactMarkup());
    setupContactForm();
  } else if (hash === "#/faq") {
    renderStaticPageView("Frequently Asked Questions", getFAQMarkup());
    setupAccordions();
  } else if (hash === "#/track-order") {
    renderStaticPageView("Track Your Order", getTrackOrderMarkup());
    setupOrderTracker();
  } else if (hash === "#/privacy-policy") {
    renderStaticPageView("Privacy Policy", getPrivacyMarkup());
  } else if (hash === "#/return-policy") {
    renderStaticPageView("Returns & Exchanges", getReturnMarkup());
  } else if (hash === "#/shipping-policy") {
    renderStaticPageView("Shipping & Delivery", getShippingMarkup());
  } else {
    MainContent.innerHTML = `<div class="container section-padding text-center"><h2>Page Not Found</h2><p>The page you are looking for does not exist.</p><br><a href="#/" class="btn btn-primary">Go Home</a></div>`;
  }
}

// View Builder: Homepage
function renderHomeView() {
  let bestSellers = PRODUCTS.slice(0, 4);
  
  MainContent.innerHTML = `
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-bg">
        <img src="images/hero_lifestyle.jpg" alt="KOZO New Collection">
      </div>
      <div class="hero-overlay"></div>
      <div class="container" style="height: 100%;">
        <div class="hero-content">
          <span class="hero-subtitle">NEW ARRIVALS / SPRING 2026</span>
          <h1 class="hero-title">The Art of Pure Structure</h1>
          <p class="hero-description">Honest materials, precision tailoring, and sophisticated simplicity. Explore our new season silhouettes crafted for effortless versatility.</p>
          <div class="hero-cta">
            <a href="#/shop" class="btn btn-accent" style="margin-right: 15px;">Shop Collection</a>
            <a href="#/about" class="btn btn-outline" style="border-color: #fff; color: #fff;">Our Philosophy</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Grid -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Shop by Category</h2>
        </div>
        <div class="category-grid">
          <div class="category-card">
            <img src="images/cat_women.jpg" class="category-img" alt="Women">
            <div class="category-overlay">
              <h3 class="category-name">Women</h3>
              <a href="#/shop" onclick="setCategoryFilter('women')" class="category-link">View All</a>
            </div>
          </div>
          <div class="category-card">
            <img src="images/cat_men.jpg" class="category-img" alt="Men">
            <div class="category-overlay">
              <h3 class="category-name">Men</h3>
              <a href="#/shop" onclick="setCategoryFilter('men')" class="category-link">View All</a>
            </div>
          </div>
          <div class="category-card">
            <img src="images/hero_lifestyle.jpg" class="category-img" alt="Oversized">
            <div class="category-overlay">
              <h3 class="category-name">Oversized</h3>
              <a href="#/shop" onclick="setCategoryFilter('oversized')" class="category-link">View All</a>
            </div>
          </div>
          <div class="category-card">
            <img src="images/cat_essentials.jpg" class="category-img" alt="Essentials">
            <div class="category-overlay">
              <h3 class="category-name">Essentials</h3>
              <a href="#/shop" onclick="setCategoryFilter('essentials')" class="category-link">View All</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    <section class="section-padding" style="background: var(--color-bg-alt);">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Best Sellers</h2>
        </div>
        <div class="product-grid">
          ${bestSellers.map(product => getProductCardMarkup(product)).join('')}
        </div>
      </div>
    </section>

    <!-- Editorial Showcase -->
    <section class="section-padding editorial-showcase">
      <div class="container">
        <div class="editorial-grid">
          <div class="editorial-content">
            <span style="font-size: 0.75rem; color: var(--color-accent); font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 5px;">Editorial Story</span>
            <h3>Supima Cotton: Re-invented Staple</h3>
            <p>Our Supima cotton tees are crafted from organic extra-long staple fibers grown in the American Southwest. Knit in a dense, heavy-weight rib structure, they offer clean, drop-shoulder shapes that preserve structure wash after wash.</p>
            <a href="#/shop" class="btn btn-outline">Explore Essentials</a>
          </div>
          <div class="editorial-image-frame">
            <img src="images/cat_essentials.jpg" alt="Supima Editorial">
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section-padding">
      <div class="container">
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"/></svg>
            </div>
            <h4>Premium Quality</h4>
            <p>100% natural, ethical fabrics curated for long-term comfort and style resilience.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125a1.125 1.125 0 001.125-1.125V9.75M3.75 12h13.5M12 9.75v-1.5m0 0l-3 3m3-3l3 3M6.75 12h10.5m-10.5-3v-1.5h10.5V9.75"/></svg>
            </div>
            <h4>Fast Shipping</h4>
            <p>Complimentary local express shipping on all orders over $150.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"/></svg>
            </div>
            <h4>Easy Returns</h4>
            <p>30-day hassle-free returns with prepaid return shipping labels.</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/></svg>
            </div>
            <h4>Secure Payments</h4>
            <p>Encrypted 256-bit payment gateways support major credit cards and digital wallets.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials slider -->
    <section class="section-padding" style="background: var(--color-bg-alt); border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
      <div class="container">
        <div class="reviews-carousel-wrapper">
          ${REVIEWS.map((review, idx) => `
            <div class="review-slide ${idx === 0 ? 'active' : ''}">
              <div class="ratings-wrapper" style="justify-content: center; margin-bottom: 15px;">
                ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
              </div>
              <blockquote class="review-text">"${review.text}"</blockquote>
              <cite class="review-author">— ${review.author}</cite>
            </div>
          `).join('')}
          <button class="review-nav-btn prev" onclick="shiftReview(-1)"><</button>
          <button class="review-nav-btn next" onclick="shiftReview(1)">></button>
        </div>
      </div>
    </section>

    <!-- Instagram Gallery -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Curated by You</h2>
          <p style="color: var(--color-text-muted); font-size: 0.85rem; margin-top: 5px;">Share your minimal look on Instagram using #KOZOATELIER</p>
        </div>
        <div class="insta-grid">
          <div class="insta-item">
            <img src="images/hero_lifestyle.jpg" class="insta-img" alt="Insta 1">
            <div class="insta-overlay"><span>@kozo_atelier</span></div>
          </div>
          <div class="insta-item">
            <img src="images/cat_women.jpg" class="insta-img" alt="Insta 2">
            <div class="insta-overlay"><span>@minimal_style</span></div>
          </div>
          <div class="insta-item">
            <img src="images/cat_men.jpg" class="insta-img" alt="Insta 3">
            <div class="insta-overlay"><span>@vienna_lines</span></div>
          </div>
          <div class="insta-item">
            <img src="images/cat_essentials.jpg" class="insta-img" alt="Insta 4">
            <div class="insta-overlay"><span>@neutral_palette</span></div>
          </div>
          <div class="insta-item">
            <img src="images/hero_lifestyle.jpg" class="insta-img" alt="Insta 5">
            <div class="insta-overlay"><span>@aesthetic_wear</span></div>
          </div>
          <div class="insta-item">
            <img src="images/cat_women.jpg" class="insta-img" alt="Insta 6">
            <div class="insta-overlay"><span>@nordic_design</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section-padding newsletter-section">
      <div class="container">
        <h3>Stay Connected</h3>
        <p>Subscribe to receive early access to new collection drops, editorial lookbooks, and exclusive design stories.</p>
        <form class="newsletter-form" onsubmit="handleNewsletter(event)">
          <input type="email" placeholder="Your email address" class="newsletter-input" required>
          <button type="submit" class="newsletter-submit">Subscribe</button>
        </form>
      </div>
    </section>
  `;
  updateProductCardWishlistButtons();
  setupSwatchesListeners();
}

function setCategoryFilter(category) {
  state.activeFilters.category = [category];
}

// Review Slider Logic
let activeReviewIdx = 0;
window.shiftReview = function(dir) {
  const slides = document.querySelectorAll(".review-slide");
  if (slides.length === 0) return;
  slides[activeReviewIdx].classList.remove("active");
  activeReviewIdx = (activeReviewIdx + dir + slides.length) % slides.length;
  slides[activeReviewIdx].classList.add("active");
};

window.handleNewsletter = function(e) {
  e.preventDefault();
  const input = e.target.querySelector("input");
  showToast(`Subscription successful: ${input.value}`);
  input.value = "";
};

// View Builder: Shop Listing Page (PLP)
function renderShopView() {
  MainContent.innerHTML = `
    <div class="container section-padding">
      <!-- Breadcrumbs -->
      <div class="breadcrumbs">
        <a href="#/">Home</a> <span>Shop</span>
      </div>

      <div class="shop-layout">
        <!-- Filters Sidebar -->
        <aside class="filters-sidebar">
          ${getFiltersMarkup()}
        </aside>

        <!-- Mobile Filter Bar trigger -->
        <div class="mobile-filter-bar">
          <button onclick="toggleMobileFilters(true)" class="btn btn-outline" style="flex:1; margin-right: 10px; font-size: 0.75rem; height: 38px; padding: 0;">Filters</button>
          <div class="sort-wrapper" style="flex:1;">
            <select id="mobile-sort-select" onchange="handleSortChange(this.value)" style="width:100%; height:38px;">
              <option value="popularity">Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <!-- Catalog Container -->
        <div class="catalog-main">
          <!-- Toolbar -->
          <div class="catalog-toolbar">
            <div class="results-count">
              Showing <span id="count-num">0</span> of ${PRODUCTS.length} products
            </div>
            
            <div class="toolbar-controls">
              <div class="sort-wrapper">
                <select id="desktop-sort-select" onchange="handleSortChange(this.value)">
                  <option value="popularity">Sort by: Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              <div class="grid-view-switcher">
                <button class="switcher-btn ${state.gridView === 2 ? 'active' : ''}" onclick="changeGridView(2)">2</button>
                <button class="switcher-btn ${state.gridView === 3 ? 'active' : ''}" onclick="changeGridView(3)">3</button>
                <button class="switcher-btn ${state.gridView === 4 ? 'active' : ''}" onclick="changeGridView(4)">4</button>
              </div>
            </div>
          </div>

          <!-- Active Filter Tags -->
          <div id="active-filters-tags" class="active-filters-tags"></div>

          <!-- Products Listing -->
          <div id="plp-product-grid" class="product-grid grid-cols-${state.gridView}">
            <!-- Dynamically populated -->
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Filters Drawer -->
    <div id="mobile-filters-drawer" class="mobile-filters-drawer">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid #e9ecef; padding-bottom:10px;">
        <h3 style="font-size:1.1rem; text-transform:uppercase;">Filters</h3>
        <button onclick="toggleMobileFilters(false)" style="font-size:1.5rem;">×</button>
      </div>
      ${getFiltersMarkup("mobile")}
    </div>
  `;

  // Set the selected sort value in both dropdowns
  const deskSort = document.getElementById("desktop-sort-select");
  const mobSort = document.getElementById("mobile-sort-select");
  if (deskSort) deskSort.value = state.currentSort;
  if (mobSort) mobSort.value = state.currentSort;

  // Render listing items
  applyFiltersAndRender();
  setupFilterChangeListeners();
}

window.toggleMobileFilters = function(open) {
  const drawer = document.getElementById("mobile-filters-drawer");
  if (drawer) {
    if (open) drawer.classList.add("open");
    else drawer.classList.remove("open");
  }
};

window.changeGridView = function(cols) {
  state.gridView = cols;
  const grid = document.getElementById("plp-product-grid");
  if (grid) {
    grid.className = `product-grid grid-cols-${cols}`;
  }
  document.querySelectorAll(".switcher-btn").forEach(btn => {
    if (parseInt(btn.textContent) === cols) btn.classList.add("active");
    else btn.classList.remove("active");
  });
};

window.handleSortChange = function(val) {
  state.currentSort = val;
  // Sync select inputs
  const deskSort = document.getElementById("desktop-sort-select");
  const mobSort = document.getElementById("mobile-sort-select");
  if (deskSort) deskSort.value = val;
  if (mobSort) mobSort.value = val;
  
  applyFiltersAndRender();
};

function getFiltersMarkup(suffix = "") {
  return `
    <div class="filter-group">
      <h3 class="filter-title">Category</h3>
      <div class="filter-options">
        <label class="filter-checkbox-label">
          <input type="checkbox" value="women" class="filter-category-${suffix}" ${state.activeFilters.category.includes("women") ? "checked" : ""}>
          Women
        </label>
        <label class="filter-checkbox-label">
          <input type="checkbox" value="men" class="filter-category-${suffix}" ${state.activeFilters.category.includes("men") ? "checked" : ""}>
          Men
        </label>
        <label class="filter-checkbox-label">
          <input type="checkbox" value="oversized" class="filter-category-${suffix}" ${state.activeFilters.category.includes("oversized") ? "checked" : ""}>
          Oversized
        </label>
        <label class="filter-checkbox-label">
          <input type="checkbox" value="essentials" class="filter-category-${suffix}" ${state.activeFilters.category.includes("essentials") ? "checked" : ""}>
          Essentials
        </label>
      </div>
    </div>

    <div class="filter-group">
      <h3 class="filter-title">Size</h3>
      <div class="size-filter-grid">
        ${["XS", "S", "M", "L", "XL", "XXL"].map(s => `
          <button class="size-filter-option size-filter-option-${suffix} ${state.activeFilters.size.includes(s) ? 'active' : ''}" data-value="${s}">${s}</button>
        `).join('')}
      </div>
    </div>

    <div class="filter-group">
      <h3 class="filter-title">Color</h3>
      <div class="color-filter-grid">
        ${[
          { name: "Terracotta", code: "#b85a3c" },
          { name: "Sand", code: "#e5d3b3" },
          { name: "Charcoal", code: "#2c2c2c" },
          { name: "Light Gray", code: "#d9d9d9" }
        ].map(c => `
          <button class="color-filter-option color-filter-option-${suffix} ${c.name.toLowerCase() === 'white' ? 'white' : ''} ${state.activeFilters.color.includes(c.name) ? 'active' : ''}" 
                  style="background-color: ${c.code};" 
                  data-value="${c.name}"
                  title="${c.name}"></button>
        `).join('')}
      </div>
    </div>

    <div class="filter-group">
      <h3 class="filter-title">Price Range</h3>
      <div class="filter-options">
        <label class="filter-checkbox-label">
          <input type="radio" name="priceRange-${suffix}" value="" class="filter-price-${suffix}" ${state.activeFilters.price === "" ? "checked" : ""}>
          All Prices
        </label>
        <label class="filter-checkbox-label">
          <input type="radio" name="priceRange-${suffix}" value="0-50" class="filter-price-${suffix}" ${state.activeFilters.price === "0-50" ? "checked" : ""}>
          Under $50
        </label>
        <label class="filter-checkbox-label">
          <input type="radio" name="priceRange-${suffix}" value="50-150" class="filter-price-${suffix}" ${state.activeFilters.price === "50-150" ? "checked" : ""}>
          $50 - $150
        </label>
        <label class="filter-checkbox-label">
          <input type="radio" name="priceRange-${suffix}" value="150-up" class="filter-price-${suffix}" ${state.activeFilters.price === "150-up" ? "checked" : ""}>
          Over $150
        </label>
      </div>
    </div>
  `;
}

function setupFilterChangeListeners() {
  // Desktop Category Checkboxes
  document.querySelectorAll(".filter-category-").forEach(input => {
    input.addEventListener("change", () => {
      const val = input.value;
      if (input.checked) state.activeFilters.category.push(val);
      else state.activeFilters.category = state.activeFilters.category.filter(c => c !== val);
      applyFiltersAndRender();
    });
  });

  // Mobile Category Checkboxes
  document.querySelectorAll(".filter-category-mobile").forEach(input => {
    input.addEventListener("change", () => {
      const val = input.value;
      if (input.checked) state.activeFilters.category.push(val);
      else state.activeFilters.category = state.activeFilters.category.filter(c => c !== val);
      applyFiltersAndRender();
    });
  });

  // Desktop Size Buttons
  document.querySelectorAll(".size-filter-option-").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.value;
      if (state.activeFilters.size.includes(val)) {
        state.activeFilters.size = state.activeFilters.size.filter(s => s !== val);
        btn.classList.remove("active");
      } else {
        state.activeFilters.size.push(val);
        btn.classList.add("active");
      }
      applyFiltersAndRender();
    });
  });

  // Mobile Size Buttons
  document.querySelectorAll(".size-filter-option-mobile").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.value;
      if (state.activeFilters.size.includes(val)) {
        state.activeFilters.size = state.activeFilters.size.filter(s => s !== val);
        btn.classList.remove("active");
      } else {
        state.activeFilters.size.push(val);
        btn.classList.add("active");
      }
      applyFiltersAndRender();
    });
  });

  // Desktop Color Options
  document.querySelectorAll(".color-filter-option-").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.value;
      if (state.activeFilters.color.includes(val)) {
        state.activeFilters.color = state.activeFilters.color.filter(c => c !== val);
        btn.classList.remove("active");
      } else {
        state.activeFilters.color.push(val);
        btn.classList.add("active");
      }
      applyFiltersAndRender();
    });
  });

  // Mobile Color Options
  document.querySelectorAll(".color-filter-option-mobile").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.value;
      if (state.activeFilters.color.includes(val)) {
        state.activeFilters.color = state.activeFilters.color.filter(c => c !== val);
        btn.classList.remove("active");
      } else {
        state.activeFilters.color.push(val);
        btn.classList.add("active");
      }
      applyFiltersAndRender();
    });
  });

  // Desktop Price Radios
  document.querySelectorAll(".filter-price-").forEach(input => {
    input.addEventListener("change", () => {
      if (input.checked) {
        state.activeFilters.price = input.value;
        applyFiltersAndRender();
      }
    });
  });

  // Mobile Price Radios
  document.querySelectorAll(".filter-price-mobile").forEach(input => {
    input.addEventListener("change", () => {
      if (input.checked) {
        state.activeFilters.price = input.value;
        applyFiltersAndRender();
      }
    });
  });
}

function applyFiltersAndRender() {
  let filtered = [...PRODUCTS];

  // 1. Category Filter
  if (state.activeFilters.category.length > 0) {
    filtered = filtered.filter(p => state.activeFilters.category.includes(p.category));
  }

  // 2. Size Filter
  if (state.activeFilters.size.length > 0) {
    filtered = filtered.filter(p => p.sizes.some(s => state.activeFilters.size.includes(s)));
  }

  // 3. Color Filter
  if (state.activeFilters.color.length > 0) {
    filtered = filtered.filter(p => p.colors.some(c => state.activeFilters.color.includes(c.name)));
  }

  // 4. Price Filter
  if (state.activeFilters.price) {
    const [min, max] = state.activeFilters.price.split("-");
    if (max === "up") {
      filtered = filtered.filter(p => p.price >= parseFloat(min));
    } else {
      filtered = filtered.filter(p => p.price >= parseFloat(min) && p.price <= parseFloat(max));
    }
  }

  // 5. Search Query Filter
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // 6. Sorting
  if (state.currentSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.currentSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // Default popularity: sort by ID or reviewsCount
    filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }

  // Render count
  const countSpan = document.getElementById("count-num");
  if (countSpan) countSpan.textContent = filtered.length;

  // Render Tag Pills
  renderFilterTags();

  // Render grid
  const grid = document.getElementById("plp-product-grid");
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
        <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="color: var(--color-border-dark); margin-bottom: 15px;"><path d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"/></svg>
        <h4 style="font-weight: 500; font-size: 1.1rem; text-transform: uppercase; margin-bottom: 5px;">No Products Found</h4>
        <p style="color: var(--color-text-muted); font-size: 0.85rem;">Try widening your pricing limits or selecting other colors/sizes.</p>
        <br>
        <button onclick="clearAllFilters()" class="btn btn-outline" style="font-size: 0.75rem; padding: 6px 15px;">Clear Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => getProductCardMarkup(product)).join('');
  updateProductCardWishlistButtons();
  setupSwatchesListeners();
}

function renderFilterTags() {
  const container = document.getElementById("active-filters-tags");
  if (!container) return;

  let tags = [];
  
  state.activeFilters.category.forEach(c => {
    tags.push({ type: "category", label: `Category: ${c}`, value: c });
  });

  state.activeFilters.size.forEach(s => {
    tags.push({ type: "size", label: `Size: ${s}`, value: s });
  });

  state.activeFilters.color.forEach(col => {
    tags.push({ type: "color", label: `Color: ${col}`, value: col });
  });

  if (state.activeFilters.price) {
    let label = `Price: Under $50`;
    if (state.activeFilters.price === "50-150") label = "Price: $50 - $150";
    else if (state.activeFilters.price === "150-up") label = "Price: Over $150";
    tags.push({ type: "price", label: label, value: state.activeFilters.price });
  }

  if (tags.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = tags.map(tag => `
    <span class="filter-tag">
      ${tag.label}
      <span onclick="removeFilterTag('${tag.type}', '${tag.value}')">×</span>
    </span>
  `).join('') + `<span onclick="clearAllFilters()" style="font-size: 0.75rem; color: var(--color-accent); cursor: pointer; text-decoration: underline; margin-left: var(--spacing-sm);">Clear All</span>`;
}

window.removeFilterTag = function(type, value) {
  if (type === "category") {
    state.activeFilters.category = state.activeFilters.category.filter(c => c !== value);
  } else if (type === "size") {
    state.activeFilters.size = state.activeFilters.size.filter(s => s !== value);
  } else if (type === "color") {
    state.activeFilters.color = state.activeFilters.color.filter(c => c !== value);
  } else if (type === "price") {
    state.activeFilters.price = "";
  }
  
  // Re-render shop listing
  renderShopView();
};

window.clearAllFilters = function() {
  state.activeFilters = {
    category: [],
    size: [],
    color: [],
    price: "",
    stock: false
  };
  state.searchQuery = "";
  const headerSearch = document.getElementById("header-search-input");
  if (headerSearch) headerSearch.value = "";
  
  renderShopView();
};

function getProductCardMarkup(product) {
  const isWishlisted = state.wishlist.includes(product.id);
  const ratingStars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-img-wrapper">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" onclick="toggleWishlist(${product.id})" aria-label="Add to Wishlist">
          <svg width="18" height="18" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path d="${isWishlisted ? 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' : 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'}"/>
          </svg>
        </button>

        <a href="#/product/${product.id}">
          <img src="${product.images[0]}" class="product-card-img primary-img" alt="${product.name}">
          ${product.images[1] ? `<img src="${product.images[1]}" class="product-card-img hover-img" alt="${product.name} alternate">` : ''}
        </a>

        <div class="product-action-bar">
          <button class="card-action-btn" onclick="openQuickView(${product.id})">Quick View</button>
        </div>
      </div>

      <div class="product-card-details">
        <a href="#/product/${product.id}"><h3 class="product-card-title">${product.name}</h3></a>
        
        <div class="ratings-wrapper">
          <span>${ratingStars}</span>
          <span class="ratings-count">(${product.reviewsCount})</span>
        </div>

        <div class="product-card-price">
          $${product.price.toFixed(2)}
          ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
        </div>

        <div class="product-card-swatches">
          ${product.colors.map((color, cIdx) => `
            <span class="swatch ${cIdx === 0 ? 'active' : ''}" 
                  style="background-color: ${color.code};" 
                  data-img="${product.images[cIdx % product.images.length]}"
                  data-name="${color.name}"
                  title="${color.name}"></span>
          `).join('')}
        </div>
      </div>
    </article>
  `;
}

function setupSwatchesListeners() {
  document.querySelectorAll(".swatch").forEach(swatch => {
    swatch.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = swatch.closest(".product-card");
      if (!card) return;
      
      // Update active swatch class
      const swatches = card.querySelectorAll(".swatch");
      swatches.forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");

      // Swap card main image
      const targetImgUrl = swatch.dataset.img;
      const primaryImg = card.querySelector(".primary-img");
      if (primaryImg && targetImgUrl) {
        primaryImg.src = targetImgUrl;
      }
    });
  });
}

// View Builder: Product Detail Page (PDP)
function renderProductDetailView(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) {
    navigateTo("#/shop");
    return;
  }

  addToRecentlyViewed(id);
  const isWishlisted = state.wishlist.includes(product.id);
  const ratingStars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  
  let activeColor = product.colors[0].name;
  let activeSize = product.sizes[0];
  let activeQty = 1;

  MainContent.innerHTML = `
    <div class="container section-padding">
      <!-- Breadcrumbs -->
      <div class="breadcrumbs">
        <a href="#/">Home</a> <span>/</span>
        <a href="#/shop">Shop</a> <span>/</span>
        <span style="color: var(--color-primary); font-weight: 500;">${product.name}</span>
      </div>

      <div class="pdp-layout">
        <!-- Gallery -->
        <div class="pdp-gallery">
          <div class="gallery-thumbnails">
            ${product.images.map((img, idx) => `
              <img src="${img}" class="gallery-thumb ${idx === 0 ? 'active' : ''}" alt="Thumbnail ${idx+1}" onclick="swapPdpMainImage('${img}', this)">
            `).join('')}
          </div>
          <div class="gallery-main-image-container" id="pdp-main-image-container" onmousemove="zoomPdpImage(event)" onmouseleave="resetPdpZoom()">
            <img src="${product.images[0]}" id="pdp-main-img" class="gallery-main-img" alt="${product.name}">
            <div class="zoom-hint">Hover to Zoom</div>
          </div>
        </div>

        <!-- Details Panel -->
        <div class="pdp-details-panel">
          <span class="pdp-category">${product.category}</span>
          <h1 class="pdp-title">${product.name}</h1>
          
          <div class="pdp-rating-badge">
            <span class="ratings-wrapper">${ratingStars}</span>
            <span class="ratings-count">${product.rating} Stars (${product.reviewsCount} reviews)</span>
          </div>

          <div class="pdp-price">
            $${product.price.toFixed(2)}
            ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
          </div>

          <p style="color: var(--color-text-muted); font-size: 0.95rem; margin-top: 10px;">${product.description}</p>

          <!-- Color Select -->
          <div style="margin-top: var(--spacing-md);">
            <div class="option-select-title">Color: <span id="pdp-active-color-lbl">${activeColor}</span></div>
            <div class="pdp-color-swatches">
              ${product.colors.map((c, idx) => `
                <button class="pdp-swatch ${idx === 0 ? 'active' : ''}" 
                        style="background-color: ${c.code};" 
                        data-name="${c.name}"
                        onclick="setPdpColor('${c.name}', this)"></button>
              `).join('')}
            </div>
          </div>

          <!-- Size Select -->
          <div>
            <div class="option-select-title">Size: <span id="pdp-active-size-lbl">${activeSize}</span></div>
            <div class="pdp-size-selector">
              ${product.sizes.map((s, idx) => `
                <button class="pdp-size-btn ${idx === 0 ? 'active' : ''}" 
                        data-size="${s}"
                        onclick="setPdpSize('${s}', this)">${s}</button>
              `).join('')}
            </div>
          </div>

          <!-- Quantity and Action Row -->
          <div class="pdp-actions-row">
            <div class="qty-stepper">
              <button class="stepper-btn" onclick="updatePdpQty(-1)">-</button>
              <div class="stepper-val" id="pdp-qty-val">1</div>
              <button class="stepper-btn" onclick="updatePdpQty(1)">+</button>
            </div>
            
            <button class="pdp-add-cart-btn" onclick="triggerPdpAddToCart()">Add to Cart</button>
            
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" style="position:relative; top:auto; right:auto; width:48px; height:48px; border: 1px solid var(--color-border-dark);">
              <svg width="20" height="20" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
            </button>
          </div>

          <!-- Accordions -->
          <div class="pdp-accordions">
            <div class="accordion-item active">
              <button class="accordion-trigger" onclick="toggleAccordion(this)">Fabric & Care Details</button>
              <div class="accordion-content">
                <p><strong>Composition:</strong> ${product.details.fabric}</p>
                <p><strong>Care Instructions:</strong> ${product.details.care}</p>
              </div>
            </div>
            <div class="accordion-item">
              <button class="accordion-trigger" onclick="toggleAccordion(this)">Shipping & Standard Returns</button>
              <div class="accordion-content">
                <p>${product.details.shipping}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products Section -->
      <section class="pdp-carousel-section">
        <h2 style="font-size: 1.25rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--spacing-lg);">Related Products</h2>
        <div class="product-grid">
          ${PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(p => getProductCardMarkup(p)).join('')}
        </div>
      </section>

      <!-- Recently Viewed Section -->
      ${renderRecentlyViewedSection(product.id)}
    </div>

    <!-- Sticky Mobile Cart Panel -->
    <div class="sticky-mobile-add-cart" id="sticky-mobile-panel">
      <div class="sticky-mobile-pdp-info">
        <img src="${product.images[0]}" class="sticky-mobile-pdp-img" alt="Pdp small thumbnail">
        <div class="sticky-mobile-pdp-details">
          <h4>${product.name}</h4>
          <p>$${product.price.toFixed(2)}</p>
        </div>
      </div>
      <button class="btn btn-accent" onclick="triggerPdpAddToCart()" style="font-size:0.75rem; height:38px; padding:0 20px;">Add To Cart</button>
    </div>
  `;

  // Gallery swapping helper
  window.swapPdpMainImage = function(src, thumbnail) {
    const mainImg = document.getElementById("pdp-main-img");
    if (mainImg) mainImg.src = src;
    document.querySelectorAll(".gallery-thumb").forEach(thumb => thumb.classList.remove("active"));
    thumbnail.classList.add("active");
  };

  // Zoom helpers
  window.zoomPdpImage = function(e) {
    const container = document.getElementById("pdp-main-image-container");
    const img = document.getElementById("pdp-main-img");
    if (!container || !img) return;
    
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    
    img.style.transformOrigin = `${percentX}% ${percentY}%`;
    img.style.transform = "scale(1.8)";
  };

  window.resetPdpZoom = function() {
    const img = document.getElementById("pdp-main-img");
    if (img) {
      img.style.transformOrigin = "center center";
      img.style.transform = "scale(1)";
    }
  };

  // Selection Swatches update functions
  window.setPdpColor = function(name, btn) {
    activeColor = name;
    document.getElementById("pdp-active-color-lbl").textContent = name;
    document.querySelectorAll(".pdp-swatch").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  };

  window.setPdpSize = function(name, btn) {
    activeSize = name;
    document.getElementById("pdp-active-size-lbl").textContent = name;
    document.querySelectorAll(".pdp-size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  };

  window.updatePdpQty = function(change) {
    activeQty = Math.max(1, activeQty + change);
    document.getElementById("pdp-qty-val").textContent = activeQty;
  };

  window.triggerPdpAddToCart = function() {
    addToCart(product.id, activeColor, activeSize, activeQty);
  };

  // Scroll event for sticky mobile cart bar
  window.addEventListener("scroll", handlePdpScroll);

  updateProductCardWishlistButtons();
  setupSwatchesListeners();
  setupStickyMobilePanelDetection();
}

function handlePdpScroll() {
  const panel = document.getElementById("sticky-mobile-panel");
  if (!panel) return;
  
  if (window.scrollY > 350) {
    panel.classList.add("visible");
  } else {
    panel.classList.remove("visible");
  }
}

function setupStickyMobilePanelDetection() {
  // Clear scroll event listener on path change
  const currentPath = window.location.hash;
  const interval = setInterval(() => {
    if (window.location.hash !== currentPath) {
      window.removeEventListener("scroll", handlePdpScroll);
      clearInterval(interval);
    }
  }, 500);
}

function renderRecentlyViewedSection(currentId) {
  const ids = state.recentlyViewed.filter(id => id !== currentId).slice(0, 4);
  if (ids.length === 0) return "";
  
  const viewedItems = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  
  return `
    <section class="pdp-carousel-section">
      <h2 style="font-size: 1.25rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: var(--spacing-lg);">Recently Viewed</h2>
      <div class="product-grid">
        ${viewedItems.map(p => getProductCardMarkup(p)).join('')}
      </div>
    </section>
  `;
}

// View Builder: Wishlist Page
function renderWishlistView() {
  MainContent.innerHTML = `
    <div class="container section-padding">
      <div class="static-page-header">
        <h1>Your Wishlist</h1>
        <p>Keep track of your favorite design pieces.</p>
      </div>

      <div id="wishlist-grid-container">
        <!-- Dynamically rendered -->
      </div>
    </div>
  `;

  const container = document.getElementById("wishlist-grid-container");
  if (!container) return;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="wishlist-empty-state">
        <div class="wishlist-empty-icon">♡</div>
        <h3>Your wishlist is empty</h3>
        <p>Browse our curated collections and add garments to your favorites to see them here.</p>
        <a href="#/shop" class="btn btn-primary" style="margin-top: 10px;">Browse Catalog</a>
      </div>
    `;
    return;
  }

  const wishlistedItems = PRODUCTS.filter(p => state.wishlist.includes(p.id));
  container.innerHTML = `
    <div class="product-grid">
      ${wishlistedItems.map(p => getProductCardMarkup(p)).join('')}
    </div>
  `;
  updateProductCardWishlistButtons();
  setupSwatchesListeners();
}

// View Builder: Shopping Cart Page
function renderCartPageView() {
  MainContent.innerHTML = `
    <div class="container section-padding">
      <div class="static-page-header">
        <h1>Shopping Bag</h1>
        <p>Review items before completing your order.</p>
      </div>

      <div id="cart-page-content">
        <!-- Loaded dynamically -->
      </div>
    </div>
  `;

  const content = document.getElementById("cart-page-content");
  if (!content) return;

  if (state.cart.length === 0) {
    content.innerHTML = `
      <div class="wishlist-empty-state">
        <div class="wishlist-empty-icon">
          <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>
        </div>
        <h3>Your shopping bag is empty</h3>
        <p>Choose lightweight wool layers, ribbed knits or classic trench pieces to complete your cart.</p>
        <a href="#/shop" class="btn btn-primary" style="margin-top: 10px;">Return To Shop</a>
      </div>
    `;
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal + shipping;

  content.innerHTML = `
    <div class="cart-page-layout">
      <!-- Left side: Table -->
      <div>
        <div class="cart-table-header">
          <div>Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div style="text-align:right;">Subtotal</div>
        </div>

        ${state.cart.map((item, idx) => `
          <div class="cart-table-row">
            <div class="cart-table-product">
              <img src="${item.image}" class="cart-table-img" alt="${item.name}">
              <div class="cart-table-details">
                <h3 class="cart-table-title"><a href="#/product/${item.id}">${item.name}</a></h3>
                <span class="cart-table-meta">Color: ${item.color} / Size: ${item.size}</span>
                <button onclick="removeFromCart(${idx})" style="text-align:left; color: var(--color-error); font-size: 0.75rem; margin-top: 5px; cursor: pointer;">Remove</button>
              </div>
            </div>
            
            <div style="font-weight: 500;">$${item.price.toFixed(2)}</div>
            
            <div>
              <div class="qty-stepper" style="height:32px; width:100px;">
                <button class="stepper-btn" style="width:30px;" onclick="updateCartQty(${idx}, -1)">-</button>
                <div class="stepper-val" style="width:40px;">${item.qty}</div>
                <button class="stepper-btn" style="width:30px;" onclick="updateCartQty(${idx}, 1)">+</button>
              </div>
            </div>

            <div style="text-align:right; font-weight: 600;">$${(item.price * item.qty).toFixed(2)}</div>
          </div>
        `).join('')}

        <div style="margin-top: 20px;">
          <a href="#/shop" class="btn btn-outline" style="font-size:0.75rem; padding: 10px 20px;">← Continue Shopping</a>
        </div>
      </div>

      <!-- Right side: Summary -->
      <div>
        <div class="cart-order-summary">
          <h3 class="summary-heading">Order Summary</h3>
          
          <div class="drawer-summary-row">
            <span>Bag Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>

          <div class="drawer-summary-row">
            <span>Standard Shipping</span>
            <span>${shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>

          <div class="promo-code-input-row">
            <input type="text" placeholder="Promo code (e.g. KOZO10)" class="promo-input" id="cart-promo-input">
            <button class="promo-btn" onclick="applyPromoCode()">Apply</button>
          </div>

          <div class="drawer-summary-row total" style="margin-top: 20px;">
            <span>Total Cost</span>
            <span id="cart-total-lbl">$${total.toFixed(2)}</span>
          </div>

          <a href="#/checkout" class="btn btn-primary btn-block" style="margin-top: var(--spacing-md); text-align:center;">Proceed to Checkout</a>
        </div>
      </div>
    </div>
  `;
}

window.applyPromoCode = function() {
  const input = document.getElementById("cart-promo-input");
  if (!input) return;
  
  if (input.value.trim().toUpperCase() === "KOZO10") {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal > 150 ? 0 : 15.00;
    const discount = subtotal * 0.1;
    const total = subtotal - discount + shipping;
    
    document.getElementById("cart-total-lbl").textContent = `$${total.toFixed(2)} (10% Off Applied)`;
    showToast("Promo Code KOZO10 (10% off subtotal) successfully applied!");
  } else {
    showToast("Invalid Promo Code", "error");
  }
};

// View Builder: Checkout Page
let checkoutStep = 1; // 1: Shipping, 2: Payment, 3: Success
let checkoutData = {
  shipping: {},
  payment: {}
};

function renderCheckoutView() {
  if (state.cart.length === 0) {
    navigateTo("#/cart");
    return;
  }

  MainContent.innerHTML = `
    <div class="container section-padding">
      <div class="static-page-header">
        <h1>Checkout</h1>
        <p>Complete your minimalist capsule order.</p>
      </div>

      <div class="checkout-layout">
        <!-- Left: Form Steps -->
        <div>
          <!-- Steps Navigation -->
          <div class="checkout-steps-nav">
            <div class="checkout-step-indicator ${checkoutStep >= 1 ? 'active' : ''} ${checkoutStep > 1 ? 'complete' : ''}">
              <div class="step-num">1</div>
              <div class="step-name">Shipping</div>
            </div>
            <div class="checkout-step-indicator ${checkoutStep >= 2 ? 'active' : ''} ${checkoutStep > 2 ? 'complete' : ''}">
              <div class="step-num">2</div>
              <div class="step-name">Payment</div>
            </div>
            <div class="checkout-step-indicator ${checkoutStep === 3 ? 'active' : ''}">
              <div class="step-num">3</div>
              <div class="step-name">Done</div>
            </div>
          </div>

          <div id="checkout-form-container">
            <!-- Dynamically populated -->
          </div>
        </div>

        <!-- Right: Order Summary Panel -->
        <div id="checkout-summary-panel">
          <!-- Dynamically populated -->
        </div>
      </div>
    </div>
  `;

  renderCheckoutStep();
}

function renderCheckoutStep() {
  const formContainer = document.getElementById("checkout-form-container");
  const summaryPanel = document.getElementById("checkout-summary-panel");
  if (!formContainer) return;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 150 ? 0 : 15.00;
  const total = subtotal + shipping;

  // Render Right summary panel (unless order is complete)
  if (checkoutStep < 3 && summaryPanel) {
    summaryPanel.innerHTML = `
      <div class="cart-order-summary">
        <h3 class="summary-heading">Order Bag</h3>
        
        <div style="max-height: 250px; overflow-y: auto; margin-bottom: 20px;">
          ${state.cart.map(item => `
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem; margin-bottom:10px;">
              <div style="display:flex; gap:10px;">
                <img src="${item.image}" style="width:36px; height:46px; object-fit:cover;">
                <div>
                  <h4 style="font-size:0.85rem; font-weight:500;">${item.name}</h4>
                  <span style="font-size:0.75rem; color:var(--color-text-muted);">Qty: ${item.qty} / ${item.size}</span>
                </div>
              </div>
              <span style="font-weight:500;">$${(item.price * item.qty).toFixed(2)}</span>
            </div>
          `).join('')}
        </div>

        <div class="drawer-summary-row" style="border-top:1px solid var(--color-border); padding-top:15px;">
          <span>Items Subtotal</span>
          <span>$${subtotal.toFixed(2)}</span>
        </div>

        <div class="drawer-summary-row">
          <span>Shipping Charge</span>
          <span>${shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>

        <div class="drawer-summary-row total" style="border-top:1px solid var(--color-border-dark); padding-top:15px;">
          <span>Payable Sum</span>
          <span>$${total.toFixed(2)}</span>
        </div>
      </div>
    `;
  } else if (summaryPanel) {
    summaryPanel.innerHTML = "";
  }

  // Render Left Form Steps
  if (checkoutStep === 1) {
    formContainer.innerHTML = `
      <form onsubmit="handleShippingSubmit(event)">
        <h3 style="font-size:1.15rem; text-transform:uppercase; margin-bottom: 20px;">Shipping Information</h3>
        
        <div class="checkout-form-group">
          <div class="form-field">
            <label for="ship-first-name">First Name *</label>
            <input type="text" id="ship-first-name" required value="${checkoutData.shipping.firstName || ''}">
          </div>
          <div class="form-field">
            <label for="ship-last-name">Last Name *</label>
            <input type="text" id="ship-last-name" required value="${checkoutData.shipping.lastName || ''}">
          </div>
        </div>

        <div class="checkout-form-group single">
          <div class="form-field">
            <label for="ship-address">Address Line *</label>
            <input type="text" id="ship-address" placeholder="Street Address, Apt, Suite" required value="${checkoutData.shipping.address || ''}">
          </div>
        </div>

        <div class="checkout-form-group">
          <div class="form-field">
            <label for="ship-city">City *</label>
            <input type="text" id="ship-city" required value="${checkoutData.shipping.city || ''}">
          </div>
          <div class="form-field">
            <label for="ship-zip">Zip / Postal Code *</label>
            <input type="text" id="ship-zip" required value="${checkoutData.shipping.zip || ''}">
          </div>
        </div>

        <div class="checkout-form-group">
          <div class="form-field">
            <label for="ship-email">Email Address *</label>
            <input type="email" id="ship-email" placeholder="for order confirmation" required value="${checkoutData.shipping.email || ''}">
          </div>
          <div class="form-field">
            <label for="ship-phone">Phone Number *</label>
            <input type="tel" id="ship-phone" placeholder="for shipping updates" required value="${checkoutData.shipping.phone || ''}">
          </div>
        </div>

        <div style="margin-top: 20px; display:flex; gap:10px;">
          <a href="#/cart" class="btn btn-outline" style="flex:1; text-align:center;">Back to Bag</a>
          <button type="submit" class="btn btn-primary" style="flex:1;">Proceed to Payment</button>
        </div>
      </form>
    `;
  } else if (checkoutStep === 2) {
    formContainer.innerHTML = `
      <form onsubmit="handlePaymentSubmit(event)">
        <h3 style="font-size:1.15rem; text-transform:uppercase; margin-bottom: 20px;">Payment Details</h3>
        
        <div class="checkout-form-group single">
          <div class="form-field">
            <label for="pay-card-number">Card Number *</label>
            <input type="text" id="pay-card-number" placeholder="4000 1234 5678 9010" required maxlength="19">
          </div>
        </div>

        <div class="checkout-form-group">
          <div class="form-field">
            <label for="pay-expiry">Expiry Date *</label>
            <input type="text" id="pay-expiry" placeholder="MM/YY" required maxlength="5">
          </div>
          <div class="form-field">
            <label for="pay-cvc">CVC Security Code *</label>
            <input type="password" id="pay-cvc" placeholder="3 Digits" required maxlength="4">
          </div>
        </div>

        <div class="checkout-form-group single">
          <div class="form-field">
            <label for="pay-cardholder">Cardholder Name *</label>
            <input type="text" id="pay-cardholder" required placeholder="John Doe">
          </div>
        </div>

        <div style="margin-top: 20px; display:flex; gap:10px;">
          <button type="button" onclick="changeCheckoutStep(1)" class="btn btn-outline" style="flex:1;">Back to Shipping</button>
          <button type="submit" class="btn btn-accent" style="flex:1;">Place Order ($${total.toFixed(2)})</button>
        </div>
      </form>
    `;
  } else if (checkoutStep === 3) {
    const orderNum = "KOZO-" + Math.floor(100000 + Math.random() * 900000);
    formContainer.innerHTML = `
      <div class="success-card">
        <div class="success-icon">✓</div>
        <h2>Order Confirmed</h2>
        <p>Thank you for shopping with KOZO Atelier. Your order has been registered and is being processed for shipping.</p>
        
        <div class="order-number">Order ID: <span id="success-order-num">${orderNum}</span></div>
        
        <p style="font-size:0.85rem; color:var(--color-text-muted);">A confirmation email was sent to <strong>${checkoutData.shipping.email || 'your email'}</strong>. Copy your Order ID to track its delivery timeline below.</p>
        
        <div style="display:flex; gap:15px; margin-top:10px;">
          <a href="#/track-order" onclick="setInitialTracker('${orderNum}')" class="btn btn-primary">Track Order</a>
          <a href="#/" class="btn btn-outline">Back Home</a>
        </div>
      </div>
    `;

    // Clear cart
    state.cart = [];
    saveCart();
    renderCartDrawer();
  }
}

window.changeCheckoutStep = function(step) {
  checkoutStep = step;
  renderCheckoutView();
};

window.setInitialTracker = function(orderId) {
  sessionStorage.setItem("kozo_track_id", orderId);
};

window.handleShippingSubmit = function(e) {
  e.preventDefault();
  checkoutData.shipping = {
    firstName: document.getElementById("ship-first-name").value,
    lastName: document.getElementById("ship-last-name").value,
    address: document.getElementById("ship-address").value,
    city: document.getElementById("ship-city").value,
    zip: document.getElementById("ship-zip").value,
    email: document.getElementById("ship-email").value,
    phone: document.getElementById("ship-phone").value
  };
  checkoutStep = 2;
  renderCheckoutView();
};

window.handlePaymentSubmit = function(e) {
  e.preventDefault();
  checkoutStep = 3;
  renderCheckoutView();
};

// View Builder: Static Pages Wrap
function renderStaticPageView(title, bodyHtml) {
  MainContent.innerHTML = `
    <div class="static-page-header">
      <div class="container">
        <h1>${title}</h1>
      </div>
    </div>
    <div class="container section-padding" style="padding-top: 0;">
      ${bodyHtml}
    </div>
  `;
}

// Static HTML templates content getters
function getAboutMarkup() {
  return `
    <div class="static-content-grid">
      <div class="brand-story">
        <h3>Our Core Philosophy</h3>
        <p>At KOZO, we reject the noise of temporary trends. We seek beauty in structure, utility, and materials. Our design team focuses on perfecting the architecture of daily garments—engineered details, raw fibers, and forms that flatter and function.</p>
        <p>Named after the concept of 'Kozo' (Japanese for structure), we strive to create apparel that forms the structural foundation of a sustainable, premium wardrobe.</p>
        <p>We work exclusively with ethical textile mills in Japan, Belgium, and Peru, manufacturing in low-volume runs to prioritize premium quality and reduce environmental impact.</p>
      </div>
      <div>
        <img src="images/hero_lifestyle.jpg" style="box-shadow: var(--shadow-md); max-height:400px; width:100%; object-fit:cover;" alt="KOZO Workshop">
      </div>
    </div>
  `;
}

function getContactMarkup() {
  return `
    <div class="static-content-grid">
      <div class="contact-info-block">
        <h3>Atelier Head Office</h3>
        <div class="contact-method">
          <div class="contact-method-icon">📍</div>
          <div>
            <h4>Atelier Address</h4>
            <p>KOZO Inc., 45 Brandstrasse, 8002 Zürich, Switzerland</p>
          </div>
        </div>
        <div class="contact-method">
          <div class="contact-method-icon">✉</div>
          <div>
            <h4>Email Inquiries</h4>
            <p>Support: support@kozo-atelier.com<br>Press: media@kozo-atelier.com</p>
          </div>
        </div>
        <div class="contact-method">
          <div class="contact-method-icon">📞</div>
          <div>
            <h4>Support Line</h4>
            <p>+41 (0) 44 234 56 78 (Mon-Fri 09:00 - 17:00 CET)</p>
          </div>
        </div>
      </div>

      <div style="background:var(--color-bg-alt); padding:var(--spacing-lg); border:1px solid var(--color-border);">
        <h3 style="margin-bottom:15px; font-size:1.15rem; text-transform:uppercase;">Send a Message</h3>
        <form onsubmit="handleContactSubmit(event)">
          <div class="checkout-form-group single" style="margin-bottom:10px;">
            <div class="form-field">
              <label for="contact-name">Your Name</label>
              <input type="text" id="contact-name" required placeholder="Full Name">
            </div>
          </div>
          <div class="checkout-form-group single" style="margin-bottom:10px;">
            <div class="form-field">
              <label for="contact-email">Email Address</label>
              <input type="email" id="contact-email" required placeholder="name@domain.com">
            </div>
          </div>
          <div class="checkout-form-group single" style="margin-bottom:15px;">
            <div class="form-field">
              <label for="contact-msg">Message Detail</label>
              <textarea id="contact-msg" required placeholder="How can we assist with your order?" style="height:120px; padding:10px; border:1px solid var(--color-border-dark); font-family:inherit;"></textarea>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Send Message</button>
        </form>
      </div>
    </div>
  `;
}

window.handleContactSubmit = function(e) {
  e.preventDefault();
  showToast("Your message was sent successfully. We will reply within 24 hours.");
  e.target.reset();
};

function getFAQMarkup() {
  return `
    <div class="faq-accordion-group">
      <div class="accordion-item active">
        <button class="accordion-trigger">What are KOZO's shipping guidelines?</button>
        <div class="accordion-content">
          <p>We ship globally. Complimentary standard delivery is provided for orders over $150. For other orders, standard shipping is a flat rate of $15. Express shipping (1-2 days) is available at checkout for $30.</p>
        </div>
      </div>
      <div class="accordion-item">
        <button class="accordion-trigger">What is your exchange and return policy?</button>
        <div class="accordion-content">
          <p>We offer free returns and exchanges within 30 days of receiving your package. Items must be unworn, unwashed, and returned in their original packaging with tags attached.</p>
        </div>
      </div>
      <div class="accordion-item">
        <button class="accordion-trigger">How do I verify garment sizing?</button>
        <div class="accordion-content">
          <p>Our sizing follows standard international dimensions. A full dimensional guide is available on every product page. We recommend choosing your standard size for tailored garments, and sizing down for oversized fits if a closer drape is desired.</p>
        </div>
      </div>
      <div class="accordion-item">
        <button class="accordion-trigger">Where are your organic fabrics sourced?</button>
        <div class="accordion-content">
          <p>We source premium extra-long staple organic cotton from growers in the southwestern United States (Supima), Belgian organic linen, and extrafine merino wool from ethically certifed alpaca and sheep ranches in Peru.</p>
        </div>
      </div>
    </div>
  `;
}

function getTrackOrderMarkup() {
  return `
    <div class="track-order-card">
      <h3 style="font-size:1.05rem; text-transform:uppercase; margin-bottom:15px; text-align:center;">Enter Order Information</h3>
      <form onsubmit="handleTrackOrderSubmit(event)">
        <div class="checkout-form-group single" style="margin-bottom:12px;">
          <div class="form-field">
            <label for="track-id">Order ID Number</label>
            <input type="text" id="track-id" placeholder="KOZO-123456" required>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Track Package</button>
      </form>

      <div id="tracker-result-box" class="track-order-result" style="display:none;">
        <!-- Timeline loaded dynamically -->
      </div>
    </div>
  `;
}

window.handleTrackOrderSubmit = function(e) {
  e.preventDefault();
  const input = document.getElementById("track-id");
  if (!input) return;
  simulateOrderTracking(input.value);
};

function simulateOrderTracking(orderId) {
  const resultBox = document.getElementById("tracker-result-box");
  if (!resultBox) return;

  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <h4 style="font-size:0.9rem; text-transform:uppercase; margin-bottom:15px;">Tracking Status: ${orderId}</h4>
    <div class="tracker-timeline">
      <div class="tracker-node completed">
        <div class="tracker-dot">✓</div>
        <div class="tracker-node-details">
          <h5>Order Placed</h5>
          <p>Confirmed and sent to fulfillment center.</p>
        </div>
      </div>
      <div class="tracker-node completed">
        <div class="tracker-dot">✓</div>
        <div class="tracker-node-details">
          <h5>Fulfillment & Packaging</h5>
          <p>Carefully wrapped in sustainable packaging.</p>
        </div>
      </div>
      <div class="tracker-node active">
        <div class="tracker-dot"></div>
        <div class="tracker-node-details">
          <h5>In Transit</h5>
          <p>Departed Zurich sorting center, en route to international hub.</p>
        </div>
      </div>
      <div class="tracker-node">
        <div class="tracker-dot"></div>
        <div class="tracker-node-details">
          <h5>Out for Delivery</h5>
          <p>Local distribution center courier dispatch.</p>
        </div>
      </div>
    </div>
  `;
}

function setupOrderTracker() {
  const storedTrackId = sessionStorage.getItem("kozo_track_id");
  if (storedTrackId) {
    const input = document.getElementById("track-id");
    if (input) {
      input.value = storedTrackId;
      simulateOrderTracking(storedTrackId);
    }
    sessionStorage.removeItem("kozo_track_id");
  }
}

function getPrivacyMarkup() {
  return `
    <div class="policy-document">
      <p style="font-style:italic;">Effective Date: June 28, 2026</p>
      <h3>1. Information We Collect</h3>
      <p>We collect structural profile, transaction, and delivery details during purchase checkout. We do not store financial details (credit cards/passwords), which are safely handled directly by our certified payment providers.</p>
      <h3>2. Cookie Usage</h3>
      <p>We use technical browser cookies to maintain your shopping bag items, wishlist items, search terms, and product review pages. No tracking cookies are used without your explicit permission.</p>
    </div>
  `;
}

function getReturnMarkup() {
  return `
    <div class="policy-document">
      <h3>30-Day Return Window</h3>
      <p>If your purchase does not meet expectations, you may register a return online within 30 days of courier delivery. Garments must be returned unwashed, unworn, in original boxing with tags intact.</p>
      <h3>Prepaid Shipping Labels</h3>
      <p>Returns inside standard service countries are free. Simply generate a shipping label from the support portal, apply to your return carton, and drop it at your local carrier station.</p>
    </div>
  `;
}

function getShippingMarkup() {
  return `
    <div class="policy-document">
      <h3>Delivery Services</h3>
      <p>Orders are dispatched from our Zurich distribution facility. We provide worldwide shipping through select logistics partners (DHL, Swiss Post, FedEx).</p>
      <h3>Shipping Rates</h3>
      <ul>
        <li>Standard Shipping (3-5 business days): Free for orders over $150, or flat $15.</li>
        <li>Express Shipping (1-2 business days): $30 flat rate worldwide.</li>
      </ul>
    </div>
  `;
}

// 5. Interactive Components Support
// Accordions Toggle Helper
function setupAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      if (!item) return;
      
      const isActive = item.classList.contains("active");
      
      // Close other accordions in the same group
      const parent = item.parentElement;
      parent.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
      
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

window.toggleAccordion = function(trigger) {
  const item = trigger.closest(".accordion-item");
  if (!item) return;
  const isActive = item.classList.contains("active");
  const parent = item.parentElement;
  parent.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
  if (!isActive) {
    item.classList.add("active");
  }
};

// 6. Sliding Drawer Logic
window.toggleCartDrawer = function() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (drawer && backdrop) {
    const isOpen = drawer.classList.contains("open");
    if (isOpen) {
      drawer.classList.remove("open");
      backdrop.classList.remove("active");
    } else {
      renderCartDrawer();
      drawer.classList.add("open");
      backdrop.classList.add("active");
    }
  }
};

window.closeCartDrawer = function() {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (drawer && backdrop) {
    drawer.classList.remove("open");
    backdrop.classList.remove("active");
  }
};

function renderCartDrawer() {
  const drawerItems = document.getElementById("drawer-items-list");
  const drawerSubtotal = document.getElementById("drawer-subtotal-lbl");
  
  if (!drawerItems || !drawerSubtotal) return;

  if (state.cart.length === 0) {
    drawerItems.innerHTML = `
      <div style="text-align:center; padding: 3rem 0; color: var(--color-text-muted);">
        <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="margin-bottom:10px;"><path d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>
        <p style="font-size:0.85rem;">Your cart is empty.</p>
      </div>
    `;
    drawerSubtotal.textContent = "$0.00";
    return;
  }

  drawerItems.innerHTML = state.cart.map((item, idx) => `
    <div class="drawer-item">
      <img src="${item.image}" class="drawer-item-img" alt="${item.name}">
      <div class="drawer-item-details">
        <div>
          <h4 class="drawer-item-title">${item.name}</h4>
          <div class="drawer-item-meta">Color: ${item.color} / Size: ${item.size}</div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
          <div class="drawer-item-qty">
            <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
          </div>
          <div class="drawer-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${idx})" aria-label="Remove item">×</button>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  drawerSubtotal.textContent = `$${subtotal.toFixed(2)}`;
}

// 7. Quick View Modal Logic
let activeQuickViewProduct = null;
window.openQuickView = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  activeQuickViewProduct = product;
  
  const modalBackdrop = document.getElementById("quickview-modal");
  const modalBody = document.getElementById("quickview-modal-body");
  if (!modalBackdrop || !modalBody) return;

  const ratingStars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  let activeColor = product.colors[0].name;
  let activeSize = product.sizes[0];

  modalBody.innerHTML = `
    <div class="modal-gallery-side">
      <img src="${product.images[0]}" id="modal-pdp-img" alt="${product.name}">
    </div>
    <div class="modal-info-side">
      <span class="pdp-category">${product.category}</span>
      <h2 class="pdp-title" style="font-size:1.5rem; margin-top:5px;">${product.name}</h2>
      
      <div class="pdp-price" style="font-size:1.25rem; margin:10px 0;">
        $${product.price.toFixed(2)}
        ${product.oldPrice ? `<span class="old-price" style="font-size:1rem;">$${product.oldPrice.toFixed(2)}</span>` : ''}
      </div>

      <p style="color:var(--color-text-muted); font-size:0.85rem; margin-bottom:15px;">${product.description.slice(0, 150)}...</p>

      <!-- Options Color -->
      <div style="margin-bottom:12px;">
        <div class="option-select-title" style="font-size:0.75rem;">Color: <span id="modal-active-color">${activeColor}</span></div>
        <div class="pdp-color-swatches" style="margin-bottom:0;">
          ${product.colors.map((c, idx) => `
            <button class="pdp-swatch ${idx === 0 ? 'active' : ''}" 
                    style="background-color: ${c.code}; width:22px; height:22px;" 
                    data-name="${c.name}"
                    onclick="setModalColor('${c.name}', this)"></button>
          `).join('')}
        </div>
      </div>

      <!-- Options Size -->
      <div style="margin-bottom:20px;">
        <div class="option-select-title" style="font-size:0.75rem;">Size: <span id="modal-active-size">${activeSize}</span></div>
        <div class="pdp-size-selector" style="margin-bottom:0; gap:5px;">
          ${product.sizes.map((s, idx) => `
            <button class="pdp-size-btn ${idx === 0 ? 'active' : ''}" 
                    style="min-width:36px; height:36px; font-size:0.75rem;"
                    data-size="${s}"
                    onclick="setModalSize('${s}', this)">${s}</button>
          `).join('')}
        </div>
      </div>

      <button class="btn btn-primary btn-block" onclick="triggerModalAddToCart()" style="height:44px; font-size:0.8rem;">Add to Cart</button>
      
      <a href="#/product/${product.id}" onclick="closeQuickViewModal()" style="display:block; text-align:center; margin-top:12px; font-size:0.8rem; text-decoration:underline;">View Full Details</a>
    </div>
  `;

  window.setModalColor = function(name, btn) {
    activeColor = name;
    document.getElementById("modal-active-color").textContent = name;
    modalBody.querySelectorAll(".pdp-swatch").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  };

  window.setModalSize = function(name, btn) {
    activeSize = name;
    document.getElementById("modal-active-size").textContent = name;
    modalBody.querySelectorAll(".pdp-size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  };

  window.triggerModalAddToCart = function() {
    addToCart(product.id, activeColor, activeSize, 1);
    closeQuickViewModal();
  };

  modalBackdrop.classList.add("active");
};

window.closeQuickViewModal = function() {
  const modalBackdrop = document.getElementById("quickview-modal");
  if (modalBackdrop) modalBackdrop.classList.remove("active");
  activeQuickViewProduct = null;
};

// 8. Navigation Events & Search
window.toggleMobileNav = function() {
  const drawer = document.getElementById("mobile-nav-drawer");
  if (drawer) drawer.classList.toggle("open");
};

window.handleHeaderSearch = function(e) {
  e.preventDefault();
  const input = document.getElementById("header-search-input");
  if (!input) return;
  
  state.searchQuery = input.value;
  navigateTo("#/shop");
  
  // If we are already on the shop page, apply filtering immediately
  if (window.location.hash === "#/shop") {
    applyFiltersAndRender();
  }
};

// Scroll listener for sticky header background styling
window.addEventListener("scroll", () => {
  const wrapper = document.getElementById("header-wrapper");
  if (!wrapper) return;
  if (window.scrollY > 50) {
    wrapper.classList.add("header-scrolled");
  } else {
    wrapper.classList.remove("header-scrolled");
  }
});

// 9. Initial Entry Execution
window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", () => {
  updateHeaderBadges();
  handleRoute();
});
