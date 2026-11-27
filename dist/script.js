(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    reveals.forEach(element => revealObserver.observe(element));
    document.documentElement.classList.add('motion-ready');
    reduceMotion.addEventListener('change', event => {
      if (event.matches) document.documentElement.classList.remove('motion-ready');
    });
  }

  const progress = document.querySelector('.reading-progress');
  const sections = [...document.querySelectorAll('main > section')];
  const navLinks = [...document.querySelectorAll('nav a')];
  let scheduled = false;
  function updateScrollState() {
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0})`;
    let current = sections[0];
    const marker = Math.min(240, window.innerHeight * 0.3);
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = sections[sections.length - 1];
    navLinks.forEach(link => {
      if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateScrollState);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateScrollState();
})();
