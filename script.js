/* ===================================================
   AUTOMATTUS – Script v3
   Centered hero layout with in-screen TV controls
   =================================================== */

(function () {
  'use strict';

  /* ─── Header scroll ─────────────────────────── */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── Reveal on scroll ───────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ─── TV Video Controls ──────────────────────── */
  const video = document.getElementById('tv-video');
  const pauseBtn = document.getElementById('pause-toggle');
  const soundBtn = document.getElementById('sound-toggle');

  const iconPlaying = document.getElementById('icon-playing'); // ⏸ pause icon
  const iconPaused = document.getElementById('icon-paused');  // ▶ play icon
  const iconMuted = document.getElementById('icon-muted');   // 🔇
  const iconSound = document.getElementById('icon-sound');   // 🔊

  if (video) {
    /* Start playing */
    video.play().catch(() => { });

    /* ── Pause / Play toggle ── */
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        if (video.paused) {
          video.play().catch(() => { });
          iconPlaying.style.display = '';
          iconPaused.style.display = 'none';
          pauseBtn.setAttribute('aria-label', 'Pausar vídeo');
        } else {
          video.pause();
          iconPlaying.style.display = 'none';
          iconPaused.style.display = '';
          pauseBtn.setAttribute('aria-label', 'Reproduzir vídeo');
        }
      });
    }

    /* ── Sound / Mute toggle ── */
    if (soundBtn) {
      let isSoundOn = false;

      soundBtn.addEventListener('click', () => {
        isSoundOn = !isSoundOn;
        video.muted = !isSoundOn;

        if (isSoundOn) {
          iconMuted.style.display = 'none';
          iconSound.style.display = '';
          soundBtn.setAttribute('aria-label', 'Desativar som do vídeo');
        } else {
          iconMuted.style.display = '';
          iconSound.style.display = 'none';
          soundBtn.setAttribute('aria-label', 'Ativar som do vídeo');
        }

        /* Resume playback if paused (clicking sound implies intent to watch) */
        if (video.paused) {
          video.play().catch(() => { });
          if (iconPlaying) iconPlaying.style.display = '';
          if (iconPaused) iconPaused.style.display = 'none';
          if (pauseBtn) pauseBtn.setAttribute('aria-label', 'Pausar vídeo');
        }
      });
    }
  }

  /* ─── Smooth scroll for anchor links ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        e.preventDefault();
        const offset = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--header-h')
        ) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
