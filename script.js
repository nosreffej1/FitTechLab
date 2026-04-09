// =============================================
// ANO NO RODAPÉ
// =============================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// =============================================
// BARRA DE PROGRESSO DE SCROLL
// =============================================
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });

// =============================================
// HEADER — SOMBRA AO ROLAR
// =============================================
const header = document.getElementById('header');

function updateHeader() {
  if (!header) return;
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });

// =============================================
// MENU MOBILE
// =============================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
      mainNav.classList.remove('is-open');
    }
  });
}

// =============================================
// BOTÃO VOLTAR AO TOPO
// =============================================
const backToTop = document.getElementById('backToTop');

function updateBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

window.addEventListener('scroll', updateBackToTop, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// ANIMAÇÃO AO ROLAR (IntersectionObserver)
// =============================================
const animatedEls = document.querySelectorAll('[data-animate]');

if ('IntersectionObserver' in window) {
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          animObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedEls.forEach(el => animObserver.observe(el));
} else {
  animatedEls.forEach(el => el.classList.add('is-visible'));
}

// =============================================
// CONTADORES ANIMADOS (STATS)
// =============================================
function animateCounter(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);

  function update() {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start);
    if (start < target) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('.stat-number[data-count]');

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          animateCounter(el, target, 1200);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => counterObserver.observe(el));
} else {
  counters.forEach(el => {
    el.textContent = el.dataset.count;
  });
}

// =============================================
// TABS DO PROGRAMA
// =============================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const targetContent = document.getElementById(target);
    if (targetContent) targetContent.classList.add('active');
  });
});

// =============================================
// FAQ ACCORDION
// =============================================
const faqQuestions = document.querySelectorAll('[data-faq]');

faqQuestions.forEach(btn => {
  const item = btn.closest('.faq-item');
  const answer = item ? item.querySelector('.faq-answer') : null;
  const icon = btn.querySelector('.faq-icon');

  if (!item || !answer) return;

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Fecha todos os outros
    faqQuestions.forEach(otherBtn => {
      const otherItem = otherBtn.closest('.faq-item');
      const otherAnswer = otherItem ? otherItem.querySelector('.faq-answer') : null;
      const otherIcon = otherBtn.querySelector('.faq-icon');
      if (otherItem && otherItem !== item) {
        otherItem.classList.remove('open');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
        if (otherIcon) otherIcon.textContent = '+';
      }
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      if (icon) icon.textContent = '+';
    } else {
      item.classList.remove('open');
      answer.style.maxHeight = null;
    }
  });
});

// =============================================
// CAROUSEL DE DEPOIMENTOS
// =============================================
(function initCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carDots');

  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  const total = slides.length;
  let current = 0;
  let autoTimer = null;

  // Cria os dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'car-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Depoimento ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.car-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  if (prevBtn) prevBtn.addEventListener('click', () => { goPrev(); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goNext(); resetAuto(); });

  // Swipe para mobile
  let touchStartX = 0;

  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
      resetAuto();
    }
  }, { passive: true });

  // Autoplay
  function startAuto() {
    autoTimer = setInterval(goNext, 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  startAuto();

  // Pausa no hover
  track.closest('.testimonial-wrapper').addEventListener('mouseenter', () => {
    clearInterval(autoTimer);
  });

  track.closest('.testimonial-wrapper').addEventListener('mouseleave', () => {
    startAuto();
  });
})();
