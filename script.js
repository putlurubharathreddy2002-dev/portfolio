/* =========================================
   PORTFOLIO SCRIPT — Bharath Reddy
   ========================================= */

"use strict";

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
});

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const observeNav = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((sec) => observeNav.observe(sec));

/* ---- Hamburger menu ---- */
const hamburger = document.getElementById("hamburger");
const navLinksEl = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  const isOpen = navLinksEl.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinksEl.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", false);
  });
});

/* ---- Typed text effect ---- */
const typedEl = document.getElementById("typedText");
const phrases = [
  "Cloud Infrastructure",
  "CI/CD Pipelines",
  "Azure Deployments",
  "Docker Containers",
  "Kubernetes Clusters",
  "IaC with Terraform",
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[phraseIdx];
  const displayed = isDeleting
    ? current.slice(0, charIdx--)
    : current.slice(0, charIdx++);

  typedEl.textContent = displayed;

  if (!isDeleting && charIdx > current.length) {
    isDeleting = true;
    setTimeout(typeLoop, 1800);
    return;
  }

  if (isDeleting && charIdx < 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    charIdx = 0;
    setTimeout(typeLoop, 400);
    return;
  }

  const speed = isDeleting ? 45 : 80;
  setTimeout(typeLoop, speed);
}

typeLoop();

/* ---- Reveal on scroll ---- */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -60px 0px" }
);

revealEls.forEach((el, i) => {
  el.dataset.delay = (i % 4) * 100;
  revealObserver.observe(el);
});

/* ---- Animated stat counters ---- */
const statNums = document.querySelectorAll(".stat-num");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -80px 0px" }
);

statNums.forEach((el) => counterObserver.observe(el));

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ---- Scroll to top ---- */
const scrollTopBtn = document.getElementById("scrollTop");
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---- Contact form ---- */
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type='submit']");
  btn.textContent = "Sending…";
  btn.disabled = true;

  // Simulate async send (replace with real API call)
  setTimeout(() => {
    contactForm.reset();
    formSuccess.hidden = false;
    btn.textContent = "Send Message";
    btn.disabled = false;
    setTimeout(() => {
      formSuccess.hidden = true;
    }, 5000);
  }, 1200);
});

/* ---- Smooth anchor scrolling with offset ---- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});
