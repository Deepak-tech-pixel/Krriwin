const navigation = [
  { label: "Home", href: "index.html", key: "home" },
  {
    label: "Products",
    href: "products.html",
    key: "products",
    submenu: [
      ["All Products", "products.html"],
      ["PP Sheets", "pp-sheets.html"],
      ["Stationery", "stationery.html"],
      ["Food & Packaging", "food-packaging.html"],
      ["Household Products", "household-products.html"],
      ["Signage & Display", "industries.html#signage-display"],
      ["Industrial Protection", "industries.html#industrial-protection"],
      ["All Applications", "industries.html"],
    ],
  },
  { label: "Industries", href: "industries.html", key: "industries" },
  { label: "Custom Manufacturing", href: "custom-manufacturing.html", key: "custom" },
  { label: "OEM / Private Label", href: "oem-private-label.html", key: "oem" },
  { label: "Manufacturing", href: "manufacturing.html", key: "manufacturing" },
  { label: "Gallery", href: "gallery.html", key: "gallery" },
  { label: "About Us", href: "about.html", key: "about" },
  { label: "Contact Us", href: "contact.html", key: "contact" },
];

const currentPage = document.body.dataset.page;
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");

header.innerHTML = `
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="index.html" aria-label="Krriwin Industries home">
        <img class="brand-logo" src="assets/krriwin-mark.png" alt="" /><span class="brand-name">KRRIWIN INDUSTRIES</span>
      </a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
      <nav id="main-nav" class="main-nav" aria-label="Main navigation">
        ${navigation.map(({ label, href, key, submenu }) => submenu
          ? `<div class="nav-dropdown">
              <div class="nav-dropdown-heading">
                <a href="${href}"${currentPage === key ? ' aria-current="page"' : ""}>${label}</a>
                <button class="submenu-toggle" type="button" aria-expanded="false" aria-controls="product-submenu" aria-label="Show product categories">⌄</button>
              </div>
              <div class="nav-submenu" id="product-submenu">
                ${submenu.map(([childLabel, childHref]) => `<a href="${childHref}">${childLabel}</a>`).join("")}
              </div>
            </div>`
          : `<a href="${href}"${currentPage === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <a class="header-quote" href="contact.html">Request a Quote</a>
    </div>
  </header>`;

footer.innerHTML = `
  <footer>
    <div class="footer-grid">
      <div>
        <a class="brand footer-brand" href="index.html"><img class="brand-logo" src="assets/krriwin-mark.png" alt="" /><span class="brand-name">KRRIWIN INDUSTRIES</span></a>
        <p>Quality polypropylene sheets and packaging solutions from Krriwin Industries.</p>
      </div>
      <div>
        <h3>Products</h3>
        <a href="pp-sheets.html">PP Sheets</a><a href="stationery.html">Stationery</a>
        <a href="food-packaging.html">Food &amp; Packaging</a><a href="household-products.html">Household Products</a>
        <a href="industries.html#signage-display">Signage &amp; Display</a><a href="industries.html#industrial-protection">Industrial Protection</a>
      </div>
      <div>
        <h3>Company</h3>
        <a href="industries.html">Industries</a><a href="manufacturing.html">Manufacturing</a>
        <a href="oem-private-label.html">OEM / Private Label</a><a href="gallery.html">Gallery</a><a href="about.html">About Us</a>
      </div>
      <div>
        <h3>Get in Touch</h3>
        <p><a class="footer-contact-action" href="tel:+919672574750"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.4a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1z" /></svg>+91 96725 74750</a></p>
        <p><a class="footer-contact-action" href="https://wa.me/919672574750" target="_blank" rel="noopener noreferrer"><svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .5A15.4 15.4 0 0 0 2.8 23.8L.7 31.5l7.9-2.1A15.5 15.5 0 1 0 16 .5zm0 28.1c-2.4 0-4.8-.6-6.8-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5A12.6 12.6 0 1 1 16 28.6zm6.9-9.4c-.4-.2-2.3-1.1-2.7-1.2s-.6-.2-.9.2-1 1.2-1.2 1.4-.4.3-.8.1a10.3 10.3 0 0 1-3.1-1.9 11.5 11.5 0 0 1-2.1-2.6c-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.2 1.3 3.7 1.5 4c.2.3 2.7 4.1 6.5 5.7.9.4 1.7.7 2.2.8.9.3 1.8.3 2.4.2.8-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8s-.3-.3-.7-.5z" /></svg>WhatsApp us</a></p>
        <p><a href="mailto:admin@krriwinindustries.com">admin@krriwinindustries.com</a></p><p>Delhi, Bawana, India</p>
        <a class="footer-contact-link" href="contact.html">Contact our team →</a>
      </div>
    </div>
    <div class="footer-bottom"><span>© 2026 Krriwin Industries. All rights reserved.</span><span>Privacy Policy · Terms</span></div>
  </footer>`;

document.body.insertAdjacentHTML("beforeend", `
  <div class="quick-contact" aria-label="Quick contact">
    <a class="quick-contact-call" href="tel:+919672574750" aria-label="Call Krriwin Industries">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.4a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1z" /></svg><span>Call</span>
    </a>
    <a class="quick-contact-whatsapp" href="https://wa.me/919672574750" target="_blank" rel="noopener noreferrer" aria-label="Chat with Krriwin Industries on WhatsApp">
      <svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .5A15.4 15.4 0 0 0 2.8 23.8L.7 31.5l7.9-2.1A15.5 15.5 0 1 0 16 .5zm0 28.1c-2.4 0-4.8-.6-6.8-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5A12.6 12.6 0 1 1 16 28.6zm6.9-9.4c-.4-.2-2.3-1.1-2.7-1.2s-.6-.2-.9.2-1 1.2-1.2 1.4-.4.3-.8.1a10.3 10.3 0 0 1-3.1-1.9 11.5 11.5 0 0 1-2.1-2.6c-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.2 1.3 3.7 1.5 4c.2.3 2.7 4.1 6.5 5.7.9.4 1.7.7 2.2.8.9.3 1.8.3 2.4.2.8-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8s-.3-.3-.7-.5z" /></svg><span>WhatsApp</span>
    </a>
  </div>`);

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const productDropdown = document.querySelector(".nav-dropdown");
const submenuButton = document.querySelector(".submenu-toggle");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

submenuButton.addEventListener("click", () => {
  const open = productDropdown.classList.toggle("is-open");
  submenuButton.setAttribute("aria-expanded", String(open));
  submenuButton.setAttribute("aria-label", open ? "Hide product categories" : "Show product categories");
});

document.addEventListener("click", (event) => {
  if (!productDropdown.contains(event.target)) {
    productDropdown.classList.remove("is-open");
    submenuButton.setAttribute("aria-expanded", "false");
    submenuButton.setAttribute("aria-label", "Show product categories");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    productDropdown.classList.remove("is-open");
    submenuButton.setAttribute("aria-expanded", "false");
    submenuButton.setAttribute("aria-label", "Show product categories");
  }
});

document.querySelectorAll(".quote-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector(".form-notice");
    const formData = new FormData(form);
    const fields = [
      ["Name", formData.get("name")],
      ["Company", formData.get("company")],
      ["Email", formData.get("email")],
      ["Phone", formData.get("phone")],
      ["Product or service", formData.get("service")],
      ["Requirement", formData.get("requirement")],
    ];
    const body = [
      "Hello Krriwin Industries, I have a website enquiry:",
      "",
      ...fields.map(([label, value]) => `${label}: ${value || "Not provided"}`),
    ].join("\n");
    const whatsappUrl = `https://wa.me/919672574750?text=${encodeURIComponent(body)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");

    message.hidden = false;
    message.textContent = "Your enquiry is ready in WhatsApp. Review the details and tap Send to submit it.";

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      window.location.assign(whatsappUrl);
    }
  });
});

if (currentPage === "home" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.body.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
}
