const typingTarget = document.querySelector("#typing-text");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("[data-nav-links]");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const form = document.querySelector("#contact-form");
const year = document.querySelector("#year");

const phrases = [
  "Transformer les donnees et les systemes en leviers de performance",
  "Diagnostiquer vite, documenter juste, ameliorer durablement",
  "Relier support IT, reporting et decisions operationnelles"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typingTarget) return;

  const phrase = phrases[phraseIndex];
  const visibleText = phrase.slice(0, charIndex);
  typingTarget.textContent = visibleText;

  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    setTimeout(typeLoop, 42);
    return;
  }

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    setTimeout(typeLoop, 1500);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeLoop, 22);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(typeLoop, 260);
}

function setMenu(open) {
  navLinks?.classList.toggle("open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  if (navToggle) navToggle.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
  if (window.lucide) window.lucide.createIcons();
}

navToggle?.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

links.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -48% 0px", threshold: 0 });

sections.forEach((section) => navObserver.observe(section));

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message) {
    status.textContent = "Merci de completer les champs obligatoires.";
    status.style.color = "#f59e0b";
    return;
  }

  status.textContent = "Message prepare. Remplacez les placeholders email/LinkedIn pour activer l'envoi reel.";
  status.style.color = "#22c55e";
  form.reset();
});

year.textContent = new Date().getFullYear();

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenu(false);
});

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();
});

typeLoop();
