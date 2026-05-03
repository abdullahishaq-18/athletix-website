// ============================================================
// ATHLETIX — SHARED SCRIPT
// ============================================================

// Sticky nav border on scroll
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
}

// Scroll reveal — IntersectionObserver
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => io.observe(el));
}

// Subtle parallax on hero phone mockup
const phone = document.getElementById('phone-mockup');
if (phone && !window.matchMedia('(max-width: 900px)').matches) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    phone.style.transform = `perspective(1200px) rotateY(${-8 + x * 4}deg) rotateX(${4 - y * 4}deg) translateY(${y * -8}px)`;
  });
}

// Subtle scroll parallax on the floating logo mark
const logoMark = document.querySelector('.logo-mark');
if (logoMark) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < 800) logoMark.style.transform = `translateY(${y * 0.15}px)`;
  }, { passive: true });
}
