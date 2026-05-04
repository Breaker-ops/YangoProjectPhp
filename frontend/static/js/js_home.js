// ── Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Scroll reveal
const revealEls = document.querySelectorAll('.reveal, .feat-card, .step-card, .testi-card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ── Counter animation
function animateCount(el, target, suffix = '') {
    const duration = 1800;
    const start = performance.now();
    const isLarge = target >= 1000;
    function update(now) {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const val = Math.round(ease * target);
        el.textContent = isLarge
            ? (val >= 1000 ? (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k+' : val)
            : val + (suffix || '');
        if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num[data-target]');
const statsObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const target = +e.target.dataset.target;
            const suffix = target === 98 || target === 65 ? '%' : '';
            animateCount(e.target, target, suffix);
            statsObs.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });
statNums.forEach(el => statsObs.observe(el));

// ── Highlight cycling in mockup
const cards = document.querySelectorAll('.trip-result-card');
let cur = 0;
setInterval(() => {
    cards.forEach(c => c.classList.remove('highlighted'));
    cur = (cur + 1) % cards.length;
    cards[cur].classList.add('highlighted');
}, 2000);