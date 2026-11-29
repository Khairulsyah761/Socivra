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

const serviceInformation = {
  management: {
    number: '01 / 04', title: 'Social Media Management',
    intro: 'Kami membantu menjaga akun sosial brand tetap aktif, rapi, dan konsisten—dengan arah yang jelas untuk setiap konten dan percakapan.',
    steps: ['Audit akun dan pahami audiens utama', 'Susun kalender konten dan jadwal publikasi', 'Tulis caption, kelola komentar, dan pantau komunitas', 'Evaluasi insight lalu sesuaikan rencana bulanan'],
    outcome: 'Akun yang terkelola konsisten, komunikasi yang dekat dengan audiens, dan ringkasan performa yang mudah dipahami.'
  },
  content: {
    number: '02 / 04', title: 'Content Creation',
    intro: 'Kami merancang konten yang terasa seperti brand Anda: mulai dari ide, naskah, sampai aset visual yang siap dipublikasikan.',
    steps: ['Tentukan pilar konten dan gaya visual', 'Kembangkan ide, hook, caption, dan storyboard', 'Produksi desain, foto, atau video pendek', 'Siapkan file dan rekomendasi format per platform'],
    outcome: 'Paket konten siap pakai yang punya cerita, konsisten secara visual, dan dibuat untuk mengundang interaksi.'
  },
  ads: {
    number: '03 / 04', title: 'Paid Social & Ads',
    intro: 'Kampanye iklan dirancang berdasarkan tujuan bisnis dan audiens, lalu dipantau agar anggaran digunakan dengan terarah.',
    steps: ['Pilih tujuan kampanye dan indikator keberhasilan', 'Tentukan audiens, penempatan, dan batas anggaran', 'Siapkan materi iklan dan variasi pesan', 'Pantau hasil, uji variasi, dan optimalkan kampanye'],
    outcome: 'Rencana iklan yang transparan, metrik yang relevan, dan keputusan optimasi berdasarkan performa.'
  },
  strategy: {
    number: '04 / 04', title: 'Strategi & Analitik',
    intro: 'Kami mengubah data kanal sosial menjadi keputusan yang bisa ditindaklanjuti, bukan sekadar deretan angka.',
    steps: ['Tinjau performa akun dan aktivitas kompetitor', 'Petakan peluang, audiens, dan pesan brand', 'Susun sasaran serta kalender eksperimen', 'Berikan laporan dan rekomendasi langkah berikutnya'],
    outcome: 'Peta strategi yang jelas, target yang realistis, dan pemahaman tentang hal yang perlu dipertahankan atau dicoba.'
  }
};

const serviceDialog = document.querySelector('#service-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogIntro = document.querySelector('#dialog-intro');
const dialogSteps = document.querySelector('#dialog-steps');
const dialogOutcome = document.querySelector('#dialog-outcome');

document.querySelectorAll('[data-service]').forEach((button) => {
  button.addEventListener('click', () => {
    const service = serviceInformation[button.dataset.service];
    if (!service) return;
    document.querySelector('#dialog-index').textContent = service.number;
    dialogTitle.textContent = service.title;
    dialogIntro.textContent = service.intro;
    dialogOutcome.textContent = service.outcome;
    dialogSteps.replaceChildren(...service.steps.map((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));
    serviceDialog.showModal();
  });
});

document.querySelectorAll('[data-dialog-close]').forEach((button) => {
  button.addEventListener('click', () => serviceDialog.close());
});

serviceDialog.addEventListener('click', (event) => {
  if (event.target === serviceDialog) serviceDialog.close();
});

document.querySelector('[data-dialog-contact]').addEventListener('click', () => serviceDialog.close());

const testimonialTrack = document.querySelector('#testimonial-track');
const testimonialCards = [...testimonialTrack.children];
const testimonialCurrent = document.querySelector('#testimonial-current');
const testimonialDots = [...document.querySelectorAll('[data-testimonial-go]')];
let testimonialIndex = 0;

function showTestimonial(index) {
  testimonialIndex = (index + testimonialCards.length) % testimonialCards.length;
  testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
  testimonialCurrent.textContent = String(testimonialIndex + 1).padStart(2, '0');
  testimonialDots.forEach((dot, dotIndex) => {
    if (dotIndex === testimonialIndex) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}

document.querySelector('[data-testimonial-prev]').addEventListener('click', () => showTestimonial(testimonialIndex - 1));
document.querySelector('[data-testimonial-next]').addEventListener('click', () => showTestimonial(testimonialIndex + 1));
testimonialDots.forEach((dot) => dot.addEventListener('click', () => showTestimonial(Number(dot.dataset.testimonialGo))));

const testimonialSlider = document.querySelector('.testimonial-slider');
testimonialSlider.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') showTestimonial(testimonialIndex + 1);
  if (event.key === 'ArrowLeft') showTestimonial(testimonialIndex - 1);
});
let touchStartX = 0;
testimonialSlider.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
testimonialSlider.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) showTestimonial(testimonialIndex + (distance < 0 ? 1 : -1));
}, { passive: true });

const revealItems = document.querySelectorAll('.service-card, .process-grid article, .testimonial-heading, .testimonial-card, .about-copy, .contact>div:first-child');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  revealItems.forEach((item) => item.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
  document.body.classList.add('has-reveal');
}

const progressBar = document.querySelector('.scroll-progress span');
const backToTop = document.querySelector('.back-to-top');
let scrollUiFrame = 0;

function updateScrollUI() {
  scrollUiFrame = 0;
  const availableScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = availableScroll > 0 ? (window.scrollY / availableScroll) * 100 : 0;
  progressBar.style.width = `${Math.min(progress, 100)}%`;
  backToTop.classList.toggle('is-visible', window.scrollY > 450);
}

window.addEventListener('scroll', () => {
  if (!scrollUiFrame) scrollUiFrame = window.requestAnimationFrame(updateScrollUI);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
updateScrollUI();
