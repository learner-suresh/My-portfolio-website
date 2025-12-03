/* ===============================================
   script.js (FINAL Fixed Sticky Navbar + Smooth Scroll)
   =============================================== */

/* Utilities */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* Elements */
const root = document.documentElement;
const header = $('header');
const themeToggle = $('#theme-toggle');
const menuToggle = $('#menu-toggle');
const nav = $('#nav');
const navLinks = $$('.nav-link');
const sections = $$('main section[id]');
const loader = $('#loader');
const scrollTopBtn = $('#scroll-top');
const yearEl = $('#year');

/* ============ Theme Toggle ============ */
const THEME_KEY = 'site-theme';
function applyTheme(theme) {
  root.classList.toggle('dark', theme === 'dark');
  localStorage.setItem(THEME_KEY, theme);
}
themeToggle?.addEventListener('click', () => {
  const isDark = root.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
});
(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
})();

/* ============ Mobile Menu ============ */
menuToggle?.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.classList.toggle('open');
  document.body.classList.toggle('nav-open');
});

navLinks.forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.classList.remove('nav-open');
  })
);

document.addEventListener('click', e => {
  if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.classList.remove('nav-open');
  }
});

/* ============ Sticky Navbar ============ */
const NAV_HEIGHT = header.offsetHeight;
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
});

/* ============ Smooth Scroll (Correct Offset) ============ */
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (!href.startsWith('#')) return;
    e.preventDefault();

    const target = document.querySelector(href);
    if (!target) return;

    const y = target.offsetTop - NAV_HEIGHT + 2;

    window.scrollTo({
      top: y,
      behavior: 'smooth'
    });
  });
});

/* ============ Active Section Highlight (Accurate) ============ */
/* ============ Active Section Highlight (Improved) ============ */
/* ============ Active Section Highlight (Final Stable Version) ============ */
function setActiveLink() {
  let currentSection = '';

  const scrollPos = window.scrollY + NAV_HEIGHT + 100; // offset buffer

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  // ✅ Handle bottom of the page (ensures contact stays active)
  if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight - 50) {
    currentSection = 'contact';
  }

  // ✅ Update navbar links
  navLinks.forEach(link => {
    const targetId = link.getAttribute('href').substring(1);
    link.classList.toggle('active', targetId === currentSection);
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);


/* ============ Scroll To Top ============ */
scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============ Loader ============ */
window.addEventListener('load', () => {
  setTimeout(() => loader && (loader.style.display = 'none'), 400);
});

/* ============ Footer Year ============ */
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============ Skill Bars Animation ============ */
const skillCards = $$('.skill-card');
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progress = entry.target.querySelector('.progress');
      const level = entry.target.dataset.skillLevel || 0;
      if (progress) progress.style.width = `${level}%`;
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });
skillCards.forEach(card => skillObserver.observe(card));

/* ============ Reveal Animations ============ */
const revealItems = $$('section .project-card, section .profile-card, section .about-photo, section .contact-card');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(i => revealObserver.observe(i));


// Initialize EmailJS once the DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // ✅ Prevent multiple initializations
  if (window.__emailFormInit) return;
  window.__emailFormInit = true;

  // ✅ Initialize EmailJS (only once)
  emailjs.init("qVF5AOlahrorOENco"); // Replace with your EmailJS public key

  const form = document.getElementById("contact-form");
  const sendBtn = form?.querySelector("button[type='submit']");

  if (!form || !sendBtn) return;

  // ✅ Prevent double-submit by using a flag
  let isSending = false;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (isSending) return; // 🧠 Block repeated clicks
    isSending = true;

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    try {
      const result = await emailjs.sendForm(
        "service_9m7clzf",   // replace with your service ID
        "template_zn31dsd", // replace with your template ID
        form
      );

      console.log("✅ EmailJS result:", result);

      if (result.status === 200) {
        alert("✅ Message sent successfully!");
        form.reset();
      } else {
        alert("⚠️ Message may not have been sent properly. Please check your email.");
      }

    } catch (error) {
      console.error("❌ Email send error:", error);
      alert("❌ Failed to send message. Please check your internet connection or try again later.");
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Message";
    }
  });
});

/* ============ Contact Form ============ */
// (function() {
//   emailjs.init("qVF5AOlahrorOENco"); // Replace with your EmailJS Public Key
// })();

// const contactForm = document.getElementById('contact-form');

// contactForm?.addEventListener('submit', function(e) {
//   e.preventDefault();

//   const serviceID = 'service_9m7clzf';   // from EmailJS dashboard
//   const templateID = 'template_zn31dsd'; // from EmailJS template

//   emailjs.sendForm(serviceID, templateID, this)
//     .then(() => {
//       alert('✅ Message sent successfully!');
//       contactForm.reset();
//     }, (err) => {
//       console.error('❌ Error:', err);
//       alert('❌ Failed to send message. Please try again later.');
//     });
// });


/* ============ ESC closes menu ============ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    document.body.classList.remove('nav-open');
  }
});
