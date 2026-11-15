/**
 * Lightweight Harbor motion helpers: scroll reveal, animated counters, magnetic hover.
 * Transform/opacity only. No-ops when the user prefers reduced motion.
 */

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealAll(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.ar-reveal').forEach((el) => {
    el.classList.add('is-visible');
    el.dataset.visible = 'true';
  });
}

export function initReveal(root: ParentNode = document): () => void {
  const nodes = [...root.querySelectorAll<HTMLElement>('.ar-reveal')];
  if (!nodes.length) return () => undefined;
  if (reduceMotion() || typeof IntersectionObserver === 'undefined') {
    revealAll(root);
    return () => undefined;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        el.dataset.visible = 'true';
        observer.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  nodes.forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}

function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const duration = Number(el.dataset.duration ?? 1200);
  if (reduceMotion()) {
    el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
    return;
  }
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    const value = Math.round(target * eased);
    el.textContent = `${prefix}${value.toLocaleString()}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initCounters(root: ParentNode = document): () => void {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-count]')];
  if (!nodes.length) return () => undefined;
  if (reduceMotion() || typeof IntersectionObserver === 'undefined') {
    nodes.forEach(animateCount);
    return () => undefined;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        animateCount(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.4 },
  );
  nodes.forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}

const coarsePointer = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(pointer: coarse)').matches;

export function initProductVideos(root: ParentNode = document): () => void {
  const blocks = [...root.querySelectorAll<HTMLElement>('.ar-product-video')];
  if (!blocks.length) return () => undefined;

  const reduced = reduceMotion();
  const cleanups: Array<() => void> = [];

  for (const block of blocks) {
    const wantsAutoplay = block.dataset.autoplay !== 'false' && !reduced;
    const video = block.querySelector<HTMLVideoElement>('[data-product-video]');
    const poster = block.querySelector<HTMLElement>('.ar-product-video__poster');
    const playBtn = block.querySelector<HTMLButtonElement>('[data-product-video-play]');
    if (!video || !playBtn) continue;

    const setPlaying = (playing: boolean) => {
      block.dataset.playing = playing ? 'true' : 'false';
      block.classList.toggle('is-playing', playing);
      if (poster) poster.hidden = playing;
      playBtn.hidden = playing && wantsAutoplay;
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    };

    if (reduced || !wantsAutoplay) {
      setPlaying(false);
      playBtn.hidden = false;
    } else {
      playBtn.hidden = true;
    }

    const togglePlay = async () => {
      try {
        if (video.paused) {
          await video.play();
          setPlaying(true);
        } else {
          video.pause();
          setPlaying(false);
        }
      } catch {
        setPlaying(false);
      }
    };

    playBtn.addEventListener('click', () => {
      void togglePlay();
    });

    if (wantsAutoplay && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.intersectionRatio >= 0.4) {
              void video
                .play()
                .then(() => setPlaying(true))
                .catch(() => setPlaying(false));
            } else {
              video.pause();
              setPlaying(false);
            }
          }
        },
        { threshold: [0, 0.4, 1] },
      );
      observer.observe(block);
      cleanups.push(() => observer.disconnect());
    }
  }

  return () => cleanups.forEach((fn) => fn());
}

export function initProductTour(root: ParentNode = document): () => void {
  const tours = [...root.querySelectorAll<HTMLElement>('.ar-product-tour')];
  if (!tours.length) return () => undefined;
  if (typeof IntersectionObserver === 'undefined') return () => undefined;

  const cleanups: Array<() => void> = [];

  for (const tour of tours) {
    const steps = [...tour.querySelectorAll<HTMLElement>('[data-tour-step]')];
    const panels = [...tour.querySelectorAll<HTMLElement>('[data-tour-panel]')];
    const mediaItems = [...tour.querySelectorAll<HTMLElement>('[data-tour-media]')];
    if (!steps.length) continue;

    const activate = (id: string | null | undefined) => {
      if (!id) return;
      for (const step of steps) {
        const on = step.dataset.tourStep === id;
        step.dataset.active = on ? '' : undefined;
        step.classList.toggle('is-active', on);
      }
      for (const panel of panels) {
        const parent = panel.closest<HTMLElement>('[data-tour-step]');
        const on = parent?.dataset.tourStep === id;
        if (on) panel.dataset.active = '';
        else panel.removeAttribute('data-active');
      }
      for (const item of mediaItems) {
        const on = item.dataset.tourMedia === id;
        if (on) item.dataset.active = '';
        else item.removeAttribute('data-active');
        item.classList.toggle('is-active', on);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target as HTMLElement | undefined;
        activate(top?.dataset.tourStep);
      },
      { rootMargin: '-20% 0px -35% 0px', threshold: [0.25, 0.5, 0.75] },
    );
    steps.forEach((step) => observer.observe(step));
    cleanups.push(() => observer.disconnect());
  }

  return () => cleanups.forEach((fn) => fn());
}

export function initTilt(root: ParentNode = document): () => void {
  if (reduceMotion() || coarsePointer()) return () => undefined;
  const nodes = [...root.querySelectorAll<HTMLElement>('.ar-tilt')];
  const cleanups: Array<() => void> = [];
  const max = 8;

  for (const el of nodes) {
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--ar-tilt-x', String(px * max));
      el.style.setProperty('--ar-tilt-y', String(-py * max));
      el.dataset.tiltActive = '';
    };
    const onLeave = () => {
      el.style.removeProperty('--ar-tilt-x');
      el.style.removeProperty('--ar-tilt-y');
      delete el.dataset.tiltActive;
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}

export function initMagnetic(root: ParentNode = document): () => void {
  if (reduceMotion()) return () => undefined;
  const nodes = [...root.querySelectorAll<HTMLElement>('.ar-magnetic')];
  const cleanups: Array<() => void> = [];
  for (const el of nodes) {
    const strength = Number(el.dataset.magnetic ?? 10);
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onLeave = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  }
  return () => cleanups.forEach((fn) => fn());
}

/** Boot all Harbor motion helpers once on the page. */
export function initHarborMotion(root: ParentNode = document): () => void {
  const stopReveal = initReveal(root);
  const stopCounters = initCounters(root);
  const stopMagnetic = initMagnetic(root);
  const stopVideos = initProductVideos(root);
  const stopTour = initProductTour(root);
  const stopTilt = initTilt(root);
  return () => {
    stopReveal();
    stopCounters();
    stopMagnetic();
    stopVideos();
    stopTour();
    stopTilt();
  };
}
