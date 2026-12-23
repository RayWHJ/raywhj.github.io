(() => {
  'use strict';

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  const navigation = Array.from(document.querySelectorAll('.section-nav a'));
  if (!sections.length || !navigation.length) return;

  let scheduled = false;

  function updateNavigation() {
    scheduled = false;
    const readingLine = Math.min(window.innerHeight * 0.3, 220);
    let activeSection = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) activeSection = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      activeSection = sections[sections.length - 1];
    }
    for (const link of navigation) {
      if (link.hash === `#${activeSection.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleNavigationUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateNavigation);
  }

  window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
  window.addEventListener('resize', scheduleNavigationUpdate);
  window.addEventListener('load', scheduleNavigationUpdate, { once: true });
  window.addEventListener('hashchange', scheduleNavigationUpdate);
  updateNavigation();
})();
