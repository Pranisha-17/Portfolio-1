// Mobile navigation, scroll effects, active section state and contact form validation.
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navItems = [...document.querySelectorAll(".nav-link")];
const backToTop = document.querySelector("#back-to-top");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Reveal elements as they enter the viewport. Reduced-motion users see content immediately.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelector("#year").textContent = new Date().getFullYear();

// Contact form: validate fields, then prepare a message in the visitor's email application.
// A backend or form provider is needed for automatic website-to-email delivery.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(field, message) {
  const input = document.querySelector(`#${field}`);
  const error = document.querySelector(`#${field}-error`);
  input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const values = {
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    subject: document.querySelector("#subject").value.trim(),
    message: document.querySelector("#message").value.trim()
  };

  const errors = {
    name: values.name.length < 2 ? "Please enter at least 2 characters." : "",
    email: !emailPattern.test(values.email) ? "Please enter a valid email address." : "",
    subject: values.subject.length < 3 ? "Please enter a subject (at least 3 characters)." : "",
    message: values.message.length < 10 ? "Please enter at least 10 characters." : ""
  };

  Object.entries(errors).forEach(([field, message]) => showError(field, message));
  if (Object.values(errors).some(Boolean)) {
    formStatus.textContent = "Please correct the highlighted fields.";
    return;
  }

  const body = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
  const mailto = `mailto:pranishaa.it25@bitsathy.ac.in?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  formStatus.textContent = "Your email app should open with the message prepared.";
});
