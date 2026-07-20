// ============================================================
// STRANDZ° — script.js
// ============================================================

// ---- CUSTOM CURSOR (desktop/fine pointer only) ----
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;

if (isFinePointer) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  (function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  })();

  document.querySelectorAll('a, button, .service-card, .style-pill, .doctor-card, .testi-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '30px'; cursor.style.height = '30px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '18px'; cursor.style.height = '18px';
    });
  });
}

// ---- PARTICLES ----
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticle() {
  const colors = ['rgba(199,125,255,', 'rgba(255,106,176,', 'rgba(106,176,255,', 'rgba(106,255,176,', 'rgba(255,176,106,'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.5 + 0.1,
    color,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    twinkleDir: 1,
  };
}

for (let i = 0; i < 80; i++) particles.push(createParticle());

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    p.alpha += p.twinkleSpeed * p.twinkleDir;
    if (p.alpha > 0.6 || p.alpha < 0.05) p.twinkleDir *= -1;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.alpha + ')';
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  let current = 0;
  const duration = 1800;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = target >= 1000 ? Math.floor(current / 1000) : Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counters = document.querySelectorAll('.stat-num');
let countersStarted = false;
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(animateCounter);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ---- SCROLL REVEAL ----
document.querySelectorAll('.service-card, .testi-card, .rootrx-feat, .doctor-card').forEach(el => {
  el.classList.add('reveal');
  const delay = el.getAttribute('data-delay') || 0;
  el.style.transitionDelay = delay + 'ms';
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- STYLES SECTION (Thumbnail Grid) ----
const stylesData = {
  wolf: {
    name: 'Wolf Cut', img: '/strandz/barsha_3.png',
    desc: 'The ultimate "I woke up like this" energy. Layers, volume, and that effortless rocker vibe — the wolf cut is the Gen Z crown jewel.',
    tags: ['#WolfCut', '#LayeredHair', '#RockerVibes']
  },
  coquette: {
    name: 'Coquette Waves', img: '/strandz/img_2.png',
    desc: 'Soft, romantic, ethereal. Coquette waves are giving old-money princess energy for the girl who\'s soft on the outside and an absolute icon inside.',
    tags: ['#CoquetteAesthetic', '#SoftWaves', '#OldMoney']
  },
  bixie: {
    name: 'Bixie Cut', img: '/strandz/img_3.png',
    desc: 'The bob-pixie hybrid that took over the internet. Edgy, chic, low-maintenance yet maximum impact. The bixie isn\'t just a cut — it\'s a whole personality.',
    tags: ['#BixieCut', '#BobPixie', '#EdgyChic']
  },
  curtain: {
    name: 'Curtain Bangs', img: '/strandz/img_4.png',
    desc: '70s inspired, TikTok approved. Curtain bangs frame the face like nothing else and work with literally every hair type. Pure versatility.',
    tags: ['#CurtainBangs', '#FaceFrame', '#70sVibes']
  },
  butterfly: {
    name: 'Butterfly Cut', img: '/strandz/img_5.png',
    desc: 'Layered, voluminous, and absolutely stunning when the wind catches it. The butterfly cut moves like a dream and photographs like a magazine cover.',
    tags: ['#ButterflyHair', '#VoluminousLayers', '#HairFlip']
  },
  shag: {
    name: 'Curly Shag', img: '/strandz/img_6.png',
    desc: 'Celebrating natural texture in the most glorious way. The curly shag is chaotic, carefree, and completely stunning. It\'s your curls doing their thing, unbothered.',
    tags: ['#CurlyShag', '#NaturalCurls', '#TexturedHair']
  }
};

const stylePhoto = document.getElementById('style-photo');
const stylePhotoText = document.getElementById('style-photo-badge-text');

document.querySelectorAll('.style-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    const key = thumb.getAttribute('data-style');
    const data = stylesData[key];
    if (!data) return;

    // Update active thumbnail
    document.querySelectorAll('.style-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');

    // Fade out text
    const nameEl = document.getElementById('style-name');
    const descEl = document.getElementById('style-desc');
    const tagsEl = document.getElementById('style-tags');
    [nameEl, descEl, tagsEl].forEach(el => {
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      el.style.opacity = '0'; el.style.transform = 'translateY(8px)';
    });

    // Fade out photo
    stylePhoto.classList.add('switching');

    setTimeout(() => {
      // Swap content
      nameEl.textContent = data.name;
      descEl.textContent = data.desc;
      tagsEl.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
      stylePhotoText.textContent = data.name;

      // Swap photo
      stylePhoto.src = data.img;
      stylePhoto.alt = data.name + ' hairstyle';
      stylePhoto.onload = () => {
        stylePhoto.classList.remove('switching');
      };
      // Fallback if already cached
      if (stylePhoto.complete) stylePhoto.classList.remove('switching');

      // Fade in text
      [nameEl, descEl, tagsEl].forEach(el => {
        el.style.opacity = '1'; el.style.transform = 'translateY(0)';
      });
    }, 220);
  });
});

// ---- MODAL FUNCTIONS ----
function openBookingModal() {
  document.getElementById('booking-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('open');
  document.body.style.overflow = '';
}
function openConsultModal() {
  document.getElementById('consult-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeConsultModal() {
  document.getElementById('consult-modal').classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOnBg(e, id) {
  if (e.target === document.getElementById(id)) {
    document.getElementById(id).classList.remove('open');
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBookingModal();
    closeConsultModal();
  }
});

// ---- TOAST ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-text').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ---- FORM SUBMISSIONS ----
function submitBooking(e) {
  e.preventDefault();
  const name = document.getElementById('book-name').value;
  const service = document.getElementById('book-service').value;
  closeBookingModal();
  setTimeout(() => showToast(`🎉 Booked! ${name}, your ${service} is confirmed!`), 400);
  e.target.reset();
}
function submitConsult(e) {
  e.preventDefault();
  const name = document.getElementById('consult-name').value;
  const concern = document.getElementById('consult-concern').value;
  closeConsultModal();
  setTimeout(() => showToast(`🩺 Consultation booked! Dr. will see you about "${concern}" soon, ${name}!`), 400);
  e.target.reset();
}

// ---- PARALLAX HERO GLOW ----
window.addEventListener('mousemove', (e) => {
  const cx = e.clientX / window.innerWidth;
  const cy = e.clientY / window.innerHeight;
  document.querySelectorAll('.hero-bg-glow').forEach((g, i) => {
    const factor = (i + 1) * 12;
    g.style.transform = `translate(${(cx - 0.5) * factor}px, ${(cy - 0.5) * factor}px)`;
  });
});

// ---- SMOOTH NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- TESTIMONIALS SLIDER ----
(function initTestiSlider() {
  const track = document.getElementById('testi-track');
  const dotsContainer = document.getElementById('testi-dots');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  if (!track) return;

  const slides = track.querySelectorAll('.testi-slide');
  const total = slides.length;
  let current = 0;
  let autoTimer = null;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to review ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function updateDots() {
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function updateButtons() {
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, total - 1));
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
    updateButtons();
  }

  prevBtn.addEventListener('click', () => { clearAutoPlay(); goTo(current - 1); startAutoPlay(); });
  nextBtn.addEventListener('click', () => { clearAutoPlay(); goTo(current + 1); startAutoPlay(); });

  // Keyboard navigation when section is visible
  document.addEventListener('keydown', (e) => {
    const section = document.getElementById('testimonials');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      if (e.key === 'ArrowLeft') { clearAutoPlay(); goTo(current - 1); startAutoPlay(); }
      if (e.key === 'ArrowRight') { clearAutoPlay(); goTo(current + 1); startAutoPlay(); }
    }
  });

  // Touch / Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      clearAutoPlay();
      goTo(diff > 0 ? current + 1 : current - 1);
      startAutoPlay();
    }
  });

  // Auto-play
  function startAutoPlay() {
    autoTimer = setInterval(() => {
      goTo(current < total - 1 ? current + 1 : 0);
    }, 5000);
  }
  function clearAutoPlay() {
    clearInterval(autoTimer);
  }

  // Init
  updateButtons();
  startAutoPlay();

  // Pause on hover
  const outer = document.querySelector('.testi-slider-outer');
  if (outer) {
    outer.addEventListener('mouseenter', clearAutoPlay);
    outer.addEventListener('mouseleave', startAutoPlay);
  }
})();

// ---- BACK TO TOP ----
(function () {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ══════════════════════════════════════════════════
//  NEGLECT SECTION — reveal & severity bars
// ══════════════════════════════════════════════════
(function initNeglect() {
  const cards = document.querySelectorAll('.nc-reveal');
  if (!cards.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);

      setTimeout(() => {
        el.classList.add('nc-visible');

        // Animate severity bars inside this card
        el.querySelectorAll('.nc-bar[data-sev]').forEach(bar => {
          const sev = parseInt(bar.dataset.sev, 10);
          // Small extra delay for bar after card appears
          setTimeout(() => { bar.style.width = sev + '%'; }, 200);
        });
      }, delay);

      io.unobserve(el);
    });
  }, { threshold: 0.12 });

  cards.forEach(card => io.observe(card));
})();

// ══════════════════════════════════════════════════
//  PREMIUM SILK HAIR CANVAS ANIMATION
// ══════════════════════════════════════════════════
(function initHairCanvas() {
  const canvas = document.getElementById('hair-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Palette — elegant, subtle metallic & pastel hues
  const COLORS = [
    'rgba(199,125,255,VAL)',   // purple
    'rgba(255,106,176,VAL)',   // pink
    'rgba(255,176,106,VAL)',   // gold
    'rgba(255,255,255,VAL)',   // white
    'rgba(150,190,255,VAL)',   // soft blue
  ];

  let W, H, strands = [], raf;

  // ── resize ──────────────────────────────────────
  function resize() {
    const hero = canvas.parentElement;
    W = canvas.width = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); buildStrands(); }, { passive: true });

  // ── Strand class ──────────────────────────────────
  class Strand {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x = Math.random() * W;
      this.y = initial ? Math.random() * H : -150;
      this.len = 200 + Math.random() * 400;   // longer, flowing strands
      this.speed = 0.08 + Math.random() * 0.15; // much slower, elegant fall
      this.swayFreq = 0.003 + Math.random() * 0.005; // graceful wave
      this.swayAmp = 30 + Math.random() * 60;
      this.thick = 0.8 + Math.random() * 1.5;
      this.curl = (Math.random() - 0.5) * 80;
      this.angle = (Math.random() - 0.5) * 0.2; // tighter vertical alignment
      this.alpha = 0;
      this.alphaTarget = 0.15 + Math.random() * 0.25; // subtle glow
      this.phase = Math.random() * Math.PI * 2;
      this.colorTemplate = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.dead = false;
    }

    getColor(a) {
      return this.colorTemplate.replace('VAL', a.toFixed(3));
    }

    update(t) {
      // Smooth fade in
      if (this.alpha < this.alphaTarget) this.alpha = Math.min(this.alphaTarget, this.alpha + 0.002);

      // Drift downward slowly
      this.y += this.speed;

      // Horizontal sway (sin wave) creates the hair-in-the-wind effect
      this.x += Math.sin(t * this.swayFreq + this.phase) * 0.3;

      // Fade out beautifully near bottom
      const fadeZone = H * 0.25;
      if (this.y + this.len > H - fadeZone) {
        const ratio = ((this.y + this.len) - (H - fadeZone)) / (fadeZone + this.len);
        this.alpha = Math.max(0, this.alphaTarget * (1 - ratio));
      }

      if (this.y > H + 50) this.dead = true;
    }

    draw(t) {
      const swayX = Math.sin(t * this.swayFreq + this.phase) * this.swayAmp;

      const sx = this.x + swayX;
      const sy = this.y;

      const ex = this.x + swayX + Math.sin(this.angle) * this.len + this.curl;
      const ey = sy + Math.cos(this.angle) * this.len;

      // Double bezier for a soft "S" curve
      const cx1 = sx + this.curl * 0.5 + swayX * 0.5;
      const cy1 = sy + this.len * 0.3;

      const cx2 = ex - this.curl * 0.5;
      const cy2 = ey - this.len * 0.3;

      const grad = ctx.createLinearGradient(sx, sy, ex, ey);
      grad.addColorStop(0, this.getColor(0));
      grad.addColorStop(0.3, this.getColor(this.alpha));
      grad.addColorStop(0.7, this.getColor(this.alpha * 0.8));
      grad.addColorStop(1, this.getColor(0));

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, ex, ey);

      ctx.strokeStyle = grad;
      ctx.lineWidth = this.thick;
      ctx.lineCap = 'round';
      // Subtle glow for premium feel
      ctx.shadowColor = this.getColor(this.alpha * 0.5);
      ctx.shadowBlur = 8;

      ctx.stroke();
      ctx.restore();
    }
  }

  // ── build pool ────────────────────────────────────
  function buildStrands() {
    const count = Math.max(15, Math.floor(W / 45)); // Slightly fewer, higher quality strands
    strands = Array.from({ length: count }, () => new Strand());
  }
  buildStrands();

  // ── animation loop ────────────────────────────────
  let t = 0;
  function loop() {
    ctx.clearRect(0, 0, W, H);
    t += 1;

    // Maintain pool
    const alive = strands.filter(s => !s.dead);
    while (alive.length + strands.filter(s => s.dead).length < strands.length) {
      alive.push(new Strand());
    }
    strands = strands.filter(s => !s.dead);

    if (strands.length < Math.floor(W / 45) && t % 10 === 0) {
      strands.push(new Strand());
    }

    strands.forEach(s => { s.update(t); s.draw(t); });
    raf = requestAnimationFrame(loop);
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!raf) loop();
    } else {
      cancelAnimationFrame(raf);
      raf = null;
    }
  }, { threshold: 0.05 });
  observer.observe(canvas.parentElement);

})();

// ══════════════════════════════════════════════════
//  SCISSORS SNIP TRAIL — marquee hover
// ══════════════════════════════════════════════════
(function initScissors() {
  const marquee = document.querySelector('.marquee-wrapper');
  if (!marquee) return;

  const snips = [];

  function spawnSnip(x, y) {
    const el = document.createElement('span');
    el.textContent = '✂';
    el.style.cssText = `
      position:fixed; left:${x}px; top:${y}px; pointer-events:none;
      font-size:${14 + Math.random() * 10}px;
      color:rgba(199,125,255,${0.55 + Math.random() * 0.4});
      transform:translate(-50%,-50%) rotate(${-30 + Math.random() * 60}deg) scale(0);
      transition:transform 0.25s cubic-bezier(.34,1.56,.64,1), opacity 0.4s ease;
      z-index:9999; user-select:none;
    `;
    document.body.appendChild(el);
    snips.push(el);

    // Animate in
    requestAnimationFrame(() => {
      el.style.transform = el.style.transform.replace('scale(0)', 'scale(1)');
    });

    // Fade out
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = el.style.transform.replace('scale(1)', `scale(0.6) translateY(-20px)`);
      setTimeout(() => el.remove(), 420);
    }, 350);
  }

  let lastSnip = 0;
  marquee.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSnip < 180) return;
    lastSnip = now;
    spawnSnip(e.clientX, e.clientY);
  });
})();
