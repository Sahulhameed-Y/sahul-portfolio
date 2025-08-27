
// Smooth scroll animation for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Animate on scroll
const animateElements = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2
});

animateElements.forEach(el => observer.observe(el));
animateElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.2}s`; // delays each by 0.2s more
  observer.observe(el);
});