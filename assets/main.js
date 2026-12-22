(() => {
  'use strict';

  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function updateTheme(theme) {
    root.dataset.theme = theme;
    if (themeButton) {
      themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    }
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#141414' : '#fafafa');
  }

  updateTheme(root.dataset.theme || (systemTheme.matches ? 'dark' : 'light'));

  if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateTheme(nextTheme);
      try { localStorage.setItem('portfolio-theme', nextTheme); } catch (_) { /* Preference lasts for this page. */ }
    });
  }

  systemTheme.addEventListener('change', (event) => {
    let saved = null;
    try { saved = localStorage.getItem('portfolio-theme'); } catch (_) { /* Follow system preference. */ }
    if (saved !== 'light' && saved !== 'dark') updateTheme(event.matches ? 'dark' : 'light');
  });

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
