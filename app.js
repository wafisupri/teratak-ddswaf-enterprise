// Teratak DDSWAF Enterprise & Catering — app logic
// Nameplates only; details to be filled in as we go.

const DISHES = [
  { name: "Nasi Lemak", category: "Local", emoji: "🍚", desc: "Coconut rice with sambal, egg, and anchovies." },
  { name: "Rendang", category: "Kampong", emoji: "🍲", desc: "Slow-cooked beef in spiced coconut." },
  { name: "Sate", category: "Kampong", emoji: "🍖", desc: "Grilled meat skewers with peanut sauce." },
  { name: "Mee Rebus", category: "Local", emoji: "🍜", desc: "Sweet potato noodles with thick gravy." },
  { name: "Lemak Cili Padi", category: "Local", emoji: "🌶️", desc: "Creamy dishes with bird's eye chilli." },
  { name: "Kuih", category: "Snack", emoji: "🧁", desc: "Traditional sweet bites." },
];

function renderDishes() {
  const grid = document.getElementById("dishGrid");
  if (!grid) return;
  grid.innerHTML = DISHES.map(d => `
    <article class="dish-card">
      <div class="dish-emoji" aria-hidden="true">${d.emoji}</div>
      <h3>${d.name}</h3>
      <div class="dish-cat">${d.category}</div>
      <p class="dish-desc">${d.desc}</p>
    </article>
  `).join("");
}

// Mobile nav toggle
function setupNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Back to top
function setupToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  const onScroll = () => {
    btn.classList.toggle("visible", window.scrollY > 300);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Catering form
function setupCateringForm() {
  const form = document.getElementById("cateringForm");
  const note = document.getElementById("formNote");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    note.textContent = "Thank you — we will get back to you shortly.";
    form.reset();
  });
}

// Contact form
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("contactFormNote");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    note.textContent = "Thanks — your message has been sent.";
    form.reset();
  });
}

// Year
function setupYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderDishes();
  setupNav();
  setupToTop();
  setupCateringForm();
  setupContactForm();
  setupYear();
});

// PWA install prompt
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

// Service worker registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // registration failure is non-fatal
    });
  });
}