// Mobile menu toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
  mobileMenu.addEventListener('click', () => {
    const open = navLinks.classList.toggle('active');
    mobileMenu.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

// Mark the current section in the nav
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function markActiveSection() {
  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navItems.forEach((item) => {
    item.classList.toggle('active', item.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', markActiveSection, { passive: true });
markActiveSection();
