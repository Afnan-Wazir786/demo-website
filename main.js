  /* ── PRELOADER ── */
  window.addEventListener('load', () => {
    setTimeout(() => {
      const pre = document.getElementById('preloader');
      pre.classList.add('hide');
      setTimeout(() => pre.remove(), 600);
    }, 3000);
  });
 
  /* ── NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    navbar.classList.toggle('scrolled', s > 60);
    backTop.classList.toggle('visible', s > 400);
  });
 
  /* ── HAMBURGER ── */
  document.getElementById('hamburger').addEventListener('click', function() {
    document.getElementById('navLinks').classList.toggle('open');
  });
 
  /* ── HERO SLIDESHOW ── */
  let slideIndex = 0;
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  function goSlide(n) {
    slides[slideIndex].classList.remove('active');
    dots[slideIndex].classList.remove('active');
    slideIndex = (n + slides.length) % slides.length;
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
  }
  dots.forEach(d => d.addEventListener('click', () => goSlide(+d.dataset.slide)));
  setInterval(() => goSlide(slideIndex + 1), 5000);
 
  /* ── PARTICLE CANVAS ── */
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let W, H, pts;
  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  function makeParticles() {
    pts = Array.from({length:80}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*2+0.5,
      vx:(Math.random()-0.5)*0.4,
      vy:(Math.random()-0.5)*0.4,
      a: Math.random()
    }));
  }
  function drawParticles() {
    ctx.clearRect(0,0,W,H);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(201,168,76,${0.3+p.a*0.4})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  resize(); makeParticles(); drawParticles();
  window.addEventListener('resize', () => { resize(); makeParticles(); });
 
  /* ── COUNTER ANIMATION ── */
  function animateCounter(el, target) {
    const dur = 2000; const start = Date.now();
    const tick = () => {
      const t = Math.min((Date.now()-start)/dur, 1);
      const ease = 1-Math.pow(1-t,3);
      const suffix = el.dataset.target >= 10000 ? '+' : (el.dataset.target == 98 ? '%' : '+');
      el.textContent = Math.floor(ease*target).toLocaleString() + suffix;
      if(t<1) requestAnimationFrame(tick);
    };
    tick();
  }
  let countersStarted = false;
  function tryCounters() {
    if(countersStarted) return;
    const stats = document.querySelector('.hero-stats');
    const rect  = stats.getBoundingClientRect();
    if(rect.top < window.innerHeight) {
      countersStarted = true;
      document.querySelectorAll('.stat-num').forEach(el => {
        animateCounter(el, +el.dataset.target);
      });
    }
  }
  window.addEventListener('scroll', tryCounters);
  setTimeout(tryCounters, 3500);
 
  /* ── TESTIMONIAL SLIDER ── */
  let testiIdx = 0;
  const track  = document.getElementById('testiTrack');
  const cards  = track.querySelectorAll('.testi-card');
  function perView() { return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3; }
  function moveTesti() {
    const pv = perView();
    const maxIdx = Math.max(0, cards.length - pv);
    testiIdx = Math.min(testiIdx, maxIdx);
    const w = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${testiIdx*w}px)`;
  }
  document.getElementById('testiPrev').addEventListener('click', () => { testiIdx = Math.max(0, testiIdx-1); moveTesti(); });
  document.getElementById('testiNext').addEventListener('click', () => { const pv=perView(); testiIdx = Math.min(cards.length-pv, testiIdx+1); moveTesti(); });
  window.addEventListener('resize', moveTesti);
 
  /* ── SEARCH TABS ── */
  document.querySelectorAll('.search-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.search-tab').forEach(t=>t.classList.remove('active'));
      this.classList.add('active');
    });
  });
 
  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
 
  /* ── LIGHTBOX ── */
  function openLightbox(card) {
    const img = card.querySelector('img');
    document.getElementById('lightboxImg').src = img.src;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', e => { if(e.key==='Escape') closeLightbox(); });
 
  /* ── FORM SUBMIT ── */
  function handleSubmit(btn) {
    btn.textContent = '⏳ Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✅ Enquiry Sent! We\'ll call you soon.';
      btn.style.background = 'linear-gradient(135deg, #27AE60, #2ECC71)';
      setTimeout(() => {
        btn.textContent = '✈️ Send Enquiry';
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    }, 1800);
  }
 
  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if(t) { e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'}); document.getElementById('navLinks').classList.remove('open'); }
    });
  });