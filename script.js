// Animation d'apparition au défilement (Scroll Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((el) => observer.observe(el));

// Effet de parallaxe léger sur le Hero
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    let scrollValue = window.scrollY;
    heroContent.style.marginTop = scrollValue * 0.5 + 'px';
    heroContent.style.opacity = 1 - scrollValue / 600;
});