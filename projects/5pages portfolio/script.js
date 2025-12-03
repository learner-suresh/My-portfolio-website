/* script.js
   Minimal JS:
   - Mobile nav toggle
   - Highlight current nav link
   - Small contact form handler (front-end)
   - Fill current year in footer
*/

/* Mobile nav toggle */
const navToggle = document.getElementById('nav-toggle');
const navList = document.querySelectorAll('.nav-list')[0];

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });

  // Close menu when link clicked (mobile)
  navList.addEventListener('click', (e) => {
    if (e.target.matches('.nav-link')) {
      navList.classList.remove('open');
    }
  });
}

/* Highlight active nav item based on filename */
(function highlightNav(){
  const links = document.querySelectorAll('.nav-link');
  const path = window.location.pathname.split('/').pop() || 'home.html';

  links.forEach(a => {
    const href = a.getAttribute('href');
    // small normalize: if index/home is used
    if (href === path || (href === 'home.html' && path === '')) {
      a.classList.add('active');
    } else {
      // fallback: match by contains page name
      if (path.includes(href.replace('.html', ''))) a.classList.add('active');
    }
  });
})();

/* Fill year in footers */
document.getElementById('year')?.textContent = new Date().getFullYear();
document.getElementById('year-2')?.textContent = new Date().getFullYear();
document.getElementById('year-3')?.textContent = new Date().getFullYear();
document.getElementById('year-4')?.textContent = new Date().getFullYear();
document.getElementById('year-5')?.textContent = new Date().getFullYear();

/* Contact form front-end handler */
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const message = document.getElementById('message')?.value.trim();
  const status = document.getElementById('formStatus');

  if (!name || !email || !message) {
    status.textContent = 'Please fill in all fields.';
    return false;
  }

  // Simple email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.textContent = 'Please enter a valid email.';
    return false;
  }

  // Here you'd post to your backend or 3rd-party form service.
  // For demo, we'll show a success message and reset form.
  status.style.color = '';
  status.textContent = 'Sending...';

  // Simulate async send (front-end only)
  setTimeout(() => {
    status.style.color = '#0ea5ff';
    status.textContent = 'Thanks — your message is ready to send. (This demo does not submit to a server.)';
    e.target.reset();
  }, 700);

  return false;
}

/* Small progressive enhancement: smooth scroll for anchor links (already handled by CSS scroll-behavior) */
