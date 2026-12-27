(() => {
  'use strict';

  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  const navigation = Array.from(document.querySelectorAll('.section-nav a'));
  let scheduled = false;

  function updateNavigation() {
    scheduled = false;
    if (!sections.length) return;
    const readingLine = Math.min(window.innerHeight * 0.28, 210);
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) active = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      active = sections[sections.length - 1];
    }
    for (const link of navigation) {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function scheduleNavigation() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateNavigation);
  }

  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  window.addEventListener('load', scheduleNavigation, { once: true });
  window.addEventListener('hashchange', scheduleNavigation);
  updateNavigation();

  const dialog = document.getElementById('project-dialog');
  const title = document.getElementById('project-dialog-title');
  const body = document.getElementById('project-dialog-body');
  const closeButton = dialog?.querySelector('.dialog-close');
  let previouslyFocused = null;
  let previousOverflow = '';

  if (dialog && title && body && closeButton) {
    document.querySelectorAll('[data-project]').forEach((card) => {
      card.addEventListener('click', () => {
        const template = document.getElementById(`project-${card.dataset.project}`);
        const cardTitle = card.querySelector('.work-title');
        if (!template || !cardTitle) return;
        previouslyFocused = document.activeElement;
        title.textContent = cardTitle.textContent;
        body.replaceChildren(template.content.cloneNode(true));
        dialog.classList.toggle('media-dialog', Boolean(body.querySelector('.project-media')));
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();
        const video = body.querySelector('video');
        if (video) {
          // Opening the card is the user gesture that starts playback.
          // Native controls stay available if a browser declines autoplay.
          const playback = video.play();
          if (playback) playback.catch(() => {});
        }
      });
    });

    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      const box = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      body.querySelectorAll('video').forEach((video) => {
        video.pause();
        video.currentTime = 0;
        video.removeAttribute('src');
        video.querySelectorAll('source').forEach((source) => source.removeAttribute('src'));
        video.load();
      });
      body.replaceChildren();
      dialog.classList.remove('media-dialog');
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    });
  }

  // The temporary preview embeds the PDF. The deployed site uses assets/resume.pdf.
  const embeddedResume = document.getElementById('embedded-resume');
  if (embeddedResume) {
    try {
      const binary = atob(embeddedResume.textContent.trim());
      const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      document.querySelectorAll('[data-resume-link]').forEach((link) => { link.href = url; });
    } catch (_) {
      // Preserve the normal PDF links if embedded preview data is unavailable.
    }
  }
})();
