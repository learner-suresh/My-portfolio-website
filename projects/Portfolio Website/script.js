// ================================
// Mobile Navigation Toggle
// ================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ================================
// Scroll Reveal Animation
// ================================
window.addEventListener('scroll', reveal);
document.addEventListener('DOMContentLoaded', reveal);

function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}

// ================================
// Skill Bar Animation
// ================================
window.addEventListener('scroll', () => {
  document.querySelectorAll('.progress').forEach((progress) => {
    const bar = progress.querySelector('.bar');
    const progressValue = progress.getAttribute('data-progress');
    const elementTop = progress.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      bar.style.width = progressValue + '%';
    }
  });
});

// ================================
// Contact Form Validation
// ================================
const contactForm = document.getElementById('contactForm');
const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const messageField = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  // Name Validation
  if (nameField.value.trim() === '') {
    nameError.textContent = 'Please enter your name.';
    valid = false;
  } else {
    nameError.textContent = '';
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailField.value.match(emailPattern)) {
    emailError.textContent = 'Please enter a valid email.';
    valid = false;
  } else {
    emailError.textContent = '';
  }

  // Message Validation
  if (messageField.value.trim() === '') {
    messageError.textContent = 'Please enter a message.';
    valid = false;
  } else {
    messageError.textContent = '';
  }

  if (valid) {
    formSuccess.textContent = 'Message sent successfully!';
    contactForm.reset();

    setTimeout(() => {
      formSuccess.textContent = '';
    }, 3000);
  }
});

// ================================
// Footer Year
// ================================
document.getElementById('year').textContent = new Date().getFullYear();
