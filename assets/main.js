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
  const actions = document.getElementById('project-dialog-actions');
  const closeButton = dialog?.querySelector('.dialog-close');
  let previouslyFocused = null;
  let previousOverflow = '';
  let previousRootOverflow = '';
  let destroyGalleries = () => {};

  function initializeGalleries(root) {
    const cleanups = [];
    root.querySelectorAll('[data-gallery]').forEach((gallery) => {
      const slides = Array.from(gallery.querySelectorAll('[data-gallery-slide]'));
      const dots = Array.from(gallery.querySelectorAll('[data-gallery-go]'));
      const status = gallery.querySelector('[data-gallery-status]');
      const caption = gallery.querySelector('[data-gallery-caption]');
      if (!slides.length) return;
      let current = 0;

      function showSlide(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => { slide.hidden = i !== current; });
        dots.forEach((dot, i) => {
          if (i === current) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
        if (status) status.textContent = `${current + 1} of ${slides.length}`;
        if (caption) caption.textContent = slides[current].dataset.caption || '';
      }

      gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => showSlide(current - 1));
      gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => showSlide(current + 1));
      dots.forEach((dot) => dot.addEventListener('click', () => showSlide(Number(dot.dataset.galleryGo))));

      const frame = gallery.querySelector('.gallery-image-frame');
      if (frame) {
        let gesture = null;
        let suppressClick = false;
        const onPointerDown = (event) => {
          suppressClick = false;
          if (event.pointerType !== 'touch') { gesture = null; return; }
          gesture = event.isPrimary
            ? { id: event.pointerId, x: event.clientX, y: event.clientY }
            : null;
        };
        const onPointerUp = (event) => {
          if (!gesture || gesture.id !== event.pointerId) return;
          const dx = event.clientX - gesture.x;
          const dy = event.clientY - gesture.y;
          gesture = null;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            showSlide(current + (dx < 0 ? 1 : -1));
            // Ignore the compatibility click after a swipe so it advances once.
            suppressClick = true;
          }
        };
        const onPointerCancel = () => { gesture = null; };
        const onClick = (event) => {
          if (!suppressClick) return;
          suppressClick = false;
          event.preventDefault();
          event.stopImmediatePropagation();
        };
        frame.addEventListener('pointerdown', onPointerDown, { passive: true });
        window.addEventListener('pointerup', onPointerUp, { passive: true });
        window.addEventListener('pointercancel', onPointerCancel, { passive: true });
        frame.addEventListener('click', onClick, true);
        cleanups.push(() => {
          frame.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('pointercancel', onPointerCancel);
          frame.removeEventListener('click', onClick, true);
        });
      }

      const onKeyDown = (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
        }
      };
      dialog.addEventListener('keydown', onKeyDown);
      cleanups.push(() => dialog.removeEventListener('keydown', onKeyDown));
      showSlide(0);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }

  if (dialog && title && body && closeButton) {
    document.querySelectorAll('[data-project]').forEach((card) => {
      card.addEventListener('click', () => {
        const template = document.getElementById(`project-${card.dataset.project}`);
        const cardTitle = card.querySelector('.work-title');
        if (!template || !cardTitle) return;
        previouslyFocused = document.activeElement;
        title.textContent = cardTitle.textContent;
        body.replaceChildren(template.content.cloneNode(true));
        if (actions) {
          const projectLinks = Array.from(body.querySelectorAll('[data-project-action]'));
          actions.replaceChildren(...projectLinks);
          actions.hidden = !projectLinks.length;
          body.querySelectorAll('.project-links').forEach((group) => {
            if (!group.children.length) group.remove();
          });
        }
        destroyGalleries();
        destroyGalleries = initializeGalleries(body);
        dialog.classList.toggle('media-dialog', Boolean(body.querySelector('.project-media')));
        previousOverflow = document.body.style.overflow;
        previousRootOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        dialog.showModal();
        body.scrollTop = 0;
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
      destroyGalleries();
      destroyGalleries = () => {};
      body.querySelectorAll('video').forEach((video) => {
        video.pause();
        video.currentTime = 0;
        video.removeAttribute('src');
        video.querySelectorAll('source').forEach((source) => source.removeAttribute('src'));
        video.load();
      });
      body.replaceChildren();
      if (actions) {
        actions.replaceChildren();
        actions.hidden = true;
      }
      dialog.classList.remove('media-dialog');
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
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
