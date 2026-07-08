/* ===== Alchemist Pharmacy — shared site logic ===== */

const WA_NUMBER = "923021499064"; // change here to update every WhatsApp link
const WA_TEXT = encodeURIComponent("Hi Alchemist Pharmacy, I'd like to order medicines for 30-minute home delivery.");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`;
const LOGO = "https://alchemistpharmacy.com/wp-content/uploads/2026/04/cropped-Logo-Transparent.png";

const WA_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2m0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.69 8.23-8.23 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14 0-.31-.01-.47-.01-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28"/></svg>`;

const NAV = [
  { href: "index.html",        label: "Home",         page: "home" },
  { href: "how-it-works.html", label: "How It Works",  page: "how" },
  { href: "about.html",        label: "About Us",      page: "about" },
  { href: "branches.html",     label: "Branches",      page: "branches" },
  { href: "contact.html",      label: "Contact",       page: "contact" }
];

/* --- Inject header --- */
function buildHeader(current) {
  const links = NAV.map(n =>
    `<a href="${n.href}"${n.page === current ? ' class="active"' : ""}>${n.label}</a>`
  ).join("");
  return `
  <header class="site-header" id="siteHeader">
    <div class="container nav-inner">
      <a href="index.html" class="brand" aria-label="Alchemist Pharmacy home">
        <img src="${LOGO}" alt="Alchemist Pharmacy" class="brand-logo" />
      </a>
      <nav class="nav-links" id="navLinks" aria-label="Primary">
        ${links}
        <a class="nav-cta" href="${WA_LINK}" target="_blank" rel="noopener">${WA_ICON} Order Now</a>
      </nav>
      <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

/* --- Inject footer --- */
function buildFooter() {
  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <img src="${LOGO}" alt="Alchemist Pharmacy" />
        <p>Your Trusted Partner in Health &amp; Wellness. Genuine medicines delivered to your door in 30 minutes across Lahore.</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <a href="how-it-works.html">How It Works</a>
        <a href="about.html">About Us</a>
        <a href="branches.html">Branches</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h4>Get in Touch</h4>
        <a href="tel:03021499064">📞 0302-1499064</a>
        <a href="${WA_LINK}" target="_blank" rel="noopener">💬 Order on WhatsApp</a>
        <span>🕑 Open 24 / 7</span>
        <span>📍 5 branches · Lahore</span>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">© <span id="year"></span> Alchemist Pharmacy. All rights reserved.</div>
    </div>
  </footer>
  <a class="wa-float" href="${WA_LINK}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.86 9.86 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2m0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.69 8.23-8.23 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14 0-.31-.01-.47-.01-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28"/></svg>
  </a>`;
}

/* --- Branch data (from alchemistpharmacy.com) --- */
const BRANCHES = [
  { name: "Pakistan Mint Branch", address: "GT Road, Opposite Pakistan Mint, Lahore", query: "Alchemist Pharmacy GT Road Opposite Pakistan Mint Lahore" },
  { name: "Thokar Niaz Baig",     address: "Opposite Daewoo Bus Services, Canal Bank Road, Lahore", query: "Alchemist Pharmacy Thokar Niaz Baig Canal Bank Road Lahore" },
  { name: "Allama Iqbal Town",    address: "Gulshan Block, Dubai Chowk, Allama Iqbal Town, Lahore", query: "Alchemist Pharmacy Dubai Chowk Allama Iqbal Town Lahore" },
  { name: "Johar Town",           address: "Khokhar Chowk, Johar Town, Lahore", query: "Alchemist Pharmacy Khokhar Chowk Johar Town Lahore" },
  { name: "Johar Town (411/E)",   address: "411/E Block, Johar Town, Lahore", query: "Alchemist Pharmacy 411 E Block Johar Town Lahore" }
];

/* --- Init on DOM ready --- */
document.addEventListener("DOMContentLoaded", () => {
  const current = document.body.dataset.page || "";

  // header + footer
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.outerHTML = buildHeader(current);
  if (f) f.outerHTML = buildFooter();

  // year
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // sticky header shadow
  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // mobile nav
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });
    navLinks.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // scroll reveal (with safety net: reveal anything already in view, and
  // force-reveal everything if IntersectionObserver never fires — e.g. an
  // unsupported browser or a throttled/background tab — so content is never
  // left invisible)
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach(el => el.classList.add("in"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
      });
    }, { threshold: 0.14 });
    reveals.forEach(el => revealObserver.observe(el));
    // fallback: if the observer hasn't revealed the above-the-fold items
    // shortly after load, reveal them directly using their position.
    setTimeout(() => {
      reveals.forEach(el => {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("in");
        }
      });
    }, 800);
  }

  // animated counters
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); statObserver.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".stat-num").forEach(el => statObserver.observe(el));

  // branches map
  initBranches();

  // contact form -> WhatsApp
  initContactForm();
});

function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const dur = 1400;
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initBranches() {
  const list = document.getElementById("branchList");
  const frame = document.getElementById("branchMap");
  const dir = document.getElementById("directionsLink");
  if (!list || !frame) return;

  function setMap(i) {
    const b = BRANCHES[i];
    const q = encodeURIComponent(b.query);
    frame.src = `https://www.google.com/maps?q=${q}&z=15&output=embed`;
    if (dir) dir.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    list.querySelectorAll(".branch-btn").forEach((el, j) => el.classList.toggle("active", i === j));
  }

  BRANCHES.forEach((b, i) => {
    const btn = document.createElement("button");
    btn.className = "branch-btn" + (i === 0 ? " active" : "");
    btn.innerHTML = `<h3><span class="dot"></span>${b.name}</h3><p>${b.address}</p>`;
    btn.addEventListener("click", () => setMap(i));
    list.appendChild(btn);
  });
  setMap(0);
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (form.name.value || "").trim();
    const area = (form.area.value || "").trim();
    const msg = (form.message.value || "").trim();
    const text =
      `Hi Alchemist Pharmacy, I'd like to order for 30-minute delivery.%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Area: ${encodeURIComponent(area)}%0A` +
      `Order/Message: ${encodeURIComponent(msg)}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank", "noopener");
  });
}
