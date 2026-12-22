// Apply the saved preference before the page paints. The site also works without JS.
(() => {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved;
    }
  } catch (_) {
    // System colours remain available when browser storage is disabled.
  }
})();
