const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu navigasi' : 'Tutup menu navigasi');
  mainNav.classList.toggle('is-open', !isOpen);
});

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
  mainNav.classList.remove('is-open');
}

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', (event) => {
  if (mainNav.classList.contains('is-open') && !mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

document.querySelectorAll('[data-chat-open]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const chat = window.Tawk_API;
    if (typeof chat?.maximize === 'function' && typeof chat?.showWidget === 'function') {
      event.preventDefault();
      chat.showWidget();
      chat.maximize();
    } else {
      // Keep the link's #kontak fallback while tawk.to is still loading.
      window.SOCIVRA_CHAT_PENDING = true;
    }
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const hero = document.querySelector('.hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let parallaxFrame = 0;

function updateHeroParallax() {
  parallaxFrame = 0;
  if (reducedMotion.matches) {
    hero.style.removeProperty('--art-parallax');
    hero.style.removeProperty('--bg-parallax');
    return;
  }

  const heroTop = hero.getBoundingClientRect().top;
  const offset = Math.max(-14, Math.min(14, -heroTop * 0.035));
  hero.style.setProperty('--art-parallax', `${offset.toFixed(1)}px`);
  hero.style.setProperty('--bg-parallax', `${(offset * 0.4).toFixed(1)}px`);
}

function scheduleHeroParallax() {
  if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateHeroParallax);
}

window.addEventListener('scroll', scheduleHeroParallax, { passive: true });
window.addEventListener('resize', scheduleHeroParallax, { passive: true });
reducedMotion.addEventListener?.('change', scheduleHeroParallax);
scheduleHeroParallax();
