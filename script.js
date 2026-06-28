// ─── HAMBURGER MENU ──────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// ─── STICKY NAV SHADOW ───────────────────────────────────────
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,48,135,0.12)';
  } else {
    navbar.style.boxShadow = '0 2px 8px rgba(0,48,135,0.07)';
  }
});

// ─── ACTIVE NAV LINK ON SCROLL ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-menu a');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => observerNav.observe(sec));

// ─── HERO CARDS ANIMATE IN ───────────────────────────────────
const infoCards = document.querySelectorAll('.info-card');
infoCards.forEach((card, i) => {
  setTimeout(() => {
    card.classList.add('visible');
  }, 300 + i * 120);
});

// ─── COUNTER ANIMATION ───────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statsBar = document.querySelector('.stats-bar');
let countersStarted = false;

const observerStats = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
    });
  }
}, { threshold: 0.5 });

if (statsBar) observerStats.observe(statsBar);

// ─── SCROLL REVEAL ───────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.service-card, .review-card, .about-feature, .cred, .contact-item'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms`;
  revealObserver.observe(el);
});

// ─── FORM SUBMISSION ─────────────────────────────────────────
function submitForm() {
  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const dept    = document.getElementById('dept').value;
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  if (!name || !phone || !dept) {
    shakeBtn(btn);
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-circle-check"></i> Request Sent!';
    btn.style.background = '#16a34a';
    success.classList.add('show');

    // Clear form
    ['name','phone','apptDate','message'].forEach(id => {
      document.getElementById(id).value = '';
    });
    document.getElementById('dept').value = '';
  }, 1200);
}

function shakeBtn(btn) {
  btn.style.animation = 'shake 0.4s ease';
  setTimeout(() => btn.style.animation = '', 400);
}

// Add shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-6px)}
    40%{transform:translateX(6px)}
    60%{transform:translateX(-4px)}
    80%{transform:translateX(4px)}
  }
`;
document.head.appendChild(style);

// ─── SMOOTH SCROLL OFFSET FOR STICKY NAV ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});