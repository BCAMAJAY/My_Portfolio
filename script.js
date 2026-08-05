const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const gsap = window.gsap;

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth, weighted scrolling powered by Lenis.
  const lenis = reduceMotion ? null : new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.2,
  });

  if (lenis) {
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Vanta's interactive neural-grid hero backdrop.
  let vantaEffect;
  if (!reduceMotion && window.VANTA?.NET) {
    vantaEffect = window.VANTA.NET({
      el: '#vanta-canvas',
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 0.72,
      color: 0x67e8f9,
      backgroundColor: 0x030712,
      points: 10,
      maxDistance: 22,
      spacing: 17,
      showDots: true,
    });
  }

  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    nav?.classList.toggle('nav--open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', (event) => {
      hamburger?.classList.remove('open');
      nav.classList.remove('nav--open');
      hamburger?.setAttribute('aria-expanded', 'false');
      const target = document.querySelector(link.getAttribute('href'));
      if (target && lenis) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -88, duration: 1.25 });
      }
    });
  });

  const sections = [...document.querySelectorAll('section[id]')];
  const navLinks = [...document.querySelectorAll('.nav__link')];
  const progress = document.querySelector('.scroll-progress span');
  const backToTop = document.getElementById('backToTop');

  const syncScrollUI = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max ? y / max : 0})`;
    backToTop?.classList.toggle('visible', y > 600);

    const active = sections.findLast((section) => y + 180 >= section.offsetTop);
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${active?.id || 'home'}`);
    });
  };
  window.addEventListener('scroll', syncScrollUI, { passive: true });
  syncScrollUI();

  backToTop?.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.3 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const viewAllBtn = document.getElementById('viewAllProjectsBtn');
  const morePortfolio = document.getElementById('morePortfolio');
  viewAllBtn?.addEventListener('click', () => {
    const isOpen = morePortfolio?.classList.toggle('is-open');
    const label = document.getElementById('viewAllProjectsLabel');
    const icon = document.getElementById('viewAllProjectsIcon');
    if (label) label.textContent = isOpen ? 'Show Less' : 'View All Projects';
    icon?.classList.toggle('is-rotated', isOpen);
    if (isOpen && gsap) {
      gsap.fromTo(morePortfolio.querySelectorAll('.project-card'),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out' });
    }
  });

  document.querySelectorAll('.project-card__thumb').forEach((thumb) => {
    const video = thumb.querySelector('.thumb-video');
    const playBtn = thumb.querySelector('.thumb-play');
    if (!video || !playBtn) return;
    playBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play().then(() => playBtn.classList.add('is-playing')).catch(() => {});
      } else {
        video.pause();
        playBtn.classList.remove('is-playing');
      }
    });
    video.addEventListener('loadeddata', () => {
      const placeholder = thumb.querySelector('.thumb-placeholder');
      if (placeholder) placeholder.style.opacity = '0';
    });
  });

  if (!gsap || reduceMotion) {
    document.querySelectorAll('[data-aos]').forEach((el) => el.classList.add('aos-visible'));
    document.querySelectorAll('.skill-bar__fill').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
    return;
  }

  // Cinematic entry sequence.
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro
    .from('.header', { y: -100, opacity: 0, duration: 1 })
    .from('.hero .eyebrow', { y: 25, opacity: 0, duration: 0.6 }, '-=.45')
    .from('.hero__name', { yPercent: 110, opacity: 0, rotateX: -35, duration: 1.05 }, '-=.3')
    .from('.hero__role, .hero__desc', { y: 35, opacity: 0, duration: 0.75, stagger: 0.12 }, '-=.55')
    .from('.hero__actions, .hero__social', { y: 25, opacity: 0, duration: 0.65, stagger: 0.1 }, '-=.4')
    .from('.hero__media', { x: 80, opacity: 0, scale: 0.88, duration: 1 }, '-=.9')
    .from('.hero__stats .stat-item', { x: 35, opacity: 0, duration: 0.55, stagger: 0.09 }, '-=.7');

  // Intersection-driven GSAP reveals.
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      gsap.fromTo(el,
        { y: 55, opacity: 0, rotateX: 6 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power3.out' });
      el.classList.add('aos-visible');
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px' });
  document.querySelectorAll('[data-aos]').forEach((el) => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      gsap.to(entry.target, { width: `${entry.target.dataset.width}%`, duration: 1.4, ease: 'power3.out' });
      skillObserver.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('.skill-bar__fill').forEach((bar) => skillObserver.observe(bar));

  // Magnetic CTA buttons.
  document.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      gsap.to(button, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.18,
        y: (event.clientY - rect.top - rect.height / 2) * 0.18,
        duration: 0.35,
      });
    });
    button.addEventListener('pointerleave', () => gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, .35)' }));
  });

  // 3D hover tilt for visual cards.
  document.querySelectorAll('.project-card, .service-card, .price-card, .tool-card, .contact-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
      gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 900, duration: 0.35 });
    });
    card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' }));
  });

  window.addEventListener('pagehide', () => vantaEffect?.destroy(), { once: true });
});
