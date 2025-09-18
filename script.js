// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Simple form validation feedback
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you for connecting with Nature’s Harmony!');
});