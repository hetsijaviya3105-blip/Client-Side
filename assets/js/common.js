// Common utilities shared across pages
(function () {
  // Highlight active nav link based on current page
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') && location.pathname.endsWith(link.getAttribute('href'));
    if (isActive) link.classList.add('active');
  });

  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();


