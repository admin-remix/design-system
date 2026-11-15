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

export function initCursorGlow(root: ParentNode = document): () => void {
  if (reduceMotion() || coarsePointer()) return () => undefined;
  const hosts = [...root.querySelectorAll<HTMLElement>('[data-cursor-glow], .ar-cursor-glow')];
  // Also allow a parent stage marked data-cursor-stage
  const stages = [...root.querySelectorAll<HTMLElement>('[data-cursor-stage]')];
  const targets = stages.length ? stages : hosts.length ? hosts.map((h) => h.parentElement).filter(Boolean) as HTMLElement[] : [];
  if (!targets.length && !hosts.length) return () => undefined;

  const cleanups: Array<() => void> = [];
  const apply = (el: HTMLElement, x: number, y: number, active: boolean) => {
    const rect = el.getBoundingClientRect();
    const px = x - rect.left;
    const py = y - rect.top;
    const xPct = rect.width ? (px / rect.width) * 100 : 50;
    const yPct = rect.height ? (py / rect.height) * 100 : 50;
    el.style.setProperty('--ar-pointer-x', `${px.toFixed(1)}px`);
    el.style.setProperty('--ar-pointer-y', `${py.toFixed(1)}px`);
    el.style.setProperty('--ar-pointer-x-pct', `${xPct.toFixed(2)}`);
    el.style.setProperty('--ar-pointer-y-pct', `${yPct.toFixed(2)}`);
    el.classList.toggle('is-pointer-active', active);
    el.querySelectorAll<HTMLElement>('[data-cursor-glow], .ar-cursor-glow').forEach((glow) => {
      glow.classList.toggle('is-active', active);
      glow.style.setProperty('--ar-pointer-x', `${px.toFixed(1)}px`);
      glow.style.setProperty('--ar-pointer-y', `${py.toFixed(1)}px`);
      glow.style.setProperty('--ar-pointer-x-pct', `${xPct.toFixed(2)}`);
      glow.style.setProperty('--ar-pointer-y-pct', `${yPct.toFixed(2)}`);
    });
  };

  for (const el of targets.length ? targets : hosts) {
    const onMove = (event: PointerEvent) => apply(el, event.clientX, event.clientY, true);
    const onLeave = () => el.classList.remove('is-pointer-active');
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    });
  }
  return () => cleanups.forEach((fn) => fn());
}

export function initParallax(root: ParentNode = document): () => void {
  if (reduceMotion()) return () => undefined;
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-parallax]')];
  if (!nodes.length) return () => undefined;

  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight || 1;
    for (const el of nodes) {
      const speed = Number(el.dataset.parallaxSpeed ?? 0.15);
      const rect = el.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(progress * speed * -80).toFixed(2)}px, 0)`;
    }
  };
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

export function initScrollStory(root: ParentNode = document): () => void {
  const stories = [...root.querySelectorAll<HTMLElement>('[data-scroll-story], .ar-scroll-story')];
  if (!stories.length) return () => undefined;
  if (typeof IntersectionObserver === 'undefined') return () => undefined;

  const cleanups: Array<() => void> = [];
  for (const story of stories) {
    const steps = [...story.querySelectorAll<HTMLElement>('[data-story-step]')];
    const fragments = [...story.querySelectorAll<HTMLElement>('[data-story-fragment]')];
    const links = [...story.querySelectorAll<HTMLElement>('[data-story-link]')];

    const activate = (id: string | null | undefined) => {
      if (!id) return;
      let activeIndex = -1;
      steps.forEach((step, index) => {
        const on = step.dataset.storyStep === id;
        step.classList.toggle('is-active', on);
        step.toggleAttribute('data-active', on);
        if (on) activeIndex = index;
      });
      fragments.forEach((frag, index) => {
        const on = frag.dataset.storyFragment === id;
        const connected = activeIndex >= 0 && index <= activeIndex;
        frag.classList.toggle('is-active', on);
        frag.classList.toggle('is-connected', connected);
        frag.toggleAttribute('data-active', on);
        frag.toggleAttribute('data-connected', connected);
      });
      links.forEach((link, index) => {
        link.classList.toggle('is-on', activeIndex > index);
      });
    };

    if (reduceMotion()) {
      activate(steps[steps.length - 1]?.dataset.storyStep);
      continue;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        activate((visible[0]?.target as HTMLElement | undefined)?.dataset.storyStep);
      },
      { rootMargin: '-20% 0px -35% 0px', threshold: [0.3, 0.55, 0.8] },
    );
    steps.forEach((step) => observer.observe(step));
    activate(steps[0]?.dataset.storyStep);
    cleanups.push(() => observer.disconnect());
  }
  return () => cleanups.forEach((fn) => fn());
}

export function initLiveChart(root: ParentNode = document): () => void {
  const charts = [...root.querySelectorAll<HTMLElement>('[data-live-chart], .ar-live-chart')];
  if (!charts.length) return () => undefined;
  const cleanups: Array<() => void> = [];

  for (const chart of charts) {
    const line = chart.querySelector<SVGPathElement>('[data-chart-line]');
    const bars = [...chart.querySelectorAll<HTMLElement>('[data-chart-bar]')];
    const paint = () => {
      chart.classList.add('is-drawn');
      if (line) {
        const length = line.getTotalLength?.() ?? 800;
        line.style.strokeDasharray = `${length}`;
        line.style.strokeDashoffset = reduceMotion() ? '0' : `${length}`;
        requestAnimationFrame(() => {
          line.style.transition = reduceMotion() ? 'none' : 'stroke-dashoffset 1.4s var(--ar-ease-out)';
          line.style.strokeDashoffset = '0';
        });
      }
      bars.forEach((bar) => bar.classList.add('is-grown'));
    };

    if (reduceMotion() || typeof IntersectionObserver === 'undefined') {
      paint();
      continue;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          paint();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(chart);
    cleanups.push(() => observer.disconnect());
  }
  return () => cleanups.forEach((fn) => fn());
}

export function initTyping(root: ParentNode = document): () => void {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-typing]')];
  if (!nodes.length) return () => undefined;
  const cleanups: Array<() => void> = [];
  const timers = new Set<number>();

  for (const el of nodes) {
    const full = el.dataset.typingText ?? el.textContent ?? '';
    const loop = el.dataset.typingLoop !== undefined;
    if (reduceMotion()) {
      el.textContent = full;
      continue;
    }
    let i = 0;
    let deleting = false;
    const tick = () => {
      if (!deleting) {
        i += 1;
        el.textContent = full.slice(0, i);
        if (i >= full.length) {
          if (!loop) return;
          deleting = true;
          const id = window.setTimeout(tick, 1400);
          timers.add(id);
          return;
        }
      } else {
        i -= 1;
        el.textContent = full.slice(0, Math.max(i, 0));
        if (i <= 0) deleting = false;
      }
      const id = window.setTimeout(tick, deleting ? 28 : 42);
      timers.add(id);
    };
    el.textContent = '';
    const start = window.setTimeout(tick, 400);
    timers.add(start);
  }

  cleanups.push(() => timers.forEach((id) => window.clearTimeout(id)));
  return () => cleanups.forEach((fn) => fn());
}

export function initAssembleConsole(root: ParentNode = document): () => void {
  const consoles = [...root.querySelectorAll<HTMLElement>('[data-assemble-console]')];
  if (!consoles.length) return () => undefined;

  const reduced = reduceMotion();
  const cleanups: Array<() => void> = [];
  const timers = new Set<number>();

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      if (reduced) {
        resolve();
        return;
      }
      const id = window.setTimeout(() => {
        timers.delete(id);
        resolve();
      }, ms);
      timers.add(id);
    });

  for (const panel of consoles) {
    const rows = [...panel.querySelectorAll<HTMLElement>('[data-assemble-row]')];
    const countEl = panel.querySelector<HTMLElement>('[data-assemble-count]');
    const meter = panel.querySelector<HTMLElement>('[data-assemble-meter]');
    const toast = panel.querySelector<HTMLElement>('[data-assemble-toast]');
    const toastText = panel.querySelector<HTMLElement>('[data-assemble-toast-text]');
    const replay = panel.querySelector<HTMLButtonElement>('[data-assemble-replay]');
    const waves = [...panel.querySelectorAll<HTMLElement>('[data-assemble-wave]')];
    let running = false;

    const setCount = (n: number) => {
      if (countEl) countEl.textContent = String(n);
      if (meter) meter.style.width = `${Math.round((n / Math.max(rows.length, 1)) * 100)}%`;
    };

    const reset = () => {
      setCount(0);
      for (const row of rows) {
        row.classList.remove('is-in');
        row.dataset.status = 'pending';
        const tag = row.querySelector<HTMLElement>('[data-assemble-tag]');
        const label = row.querySelector<HTMLElement>('[data-assemble-status-label]');
        tag?.classList.remove('is-on');
        if (label) label.textContent = 'Waiting';
      }
      if (toast) toast.hidden = true;
    };

    const run = async () => {
      if (running) return;
      running = true;
      reset();

      if (reduced) {
        for (const [i, row] of rows.entries()) {
          row.classList.add('is-in');
          row.dataset.status = 'ready';
          row.querySelector<HTMLElement>('[data-assemble-tag]')?.classList.add('is-on');
          const label = row.querySelector<HTMLElement>('[data-assemble-status-label]');
          if (label) label.textContent = 'Ready';
          setCount(i + 1);
        }
        if (toast && toastText) {
          toastText.textContent = 'All devices tagged';
          toast.hidden = false;
        }
        running = false;
        return;
      }

      for (const [i, row] of rows.entries()) {
        row.classList.add('is-in');
        await wait(90 + i * 40);
        row.dataset.status = 'syncing';
        const label = row.querySelector<HTMLElement>('[data-assemble-status-label]');
        if (label) label.textContent = 'Syncing';
        await wait(280);
        row.dataset.status = 'ready';
        if (label) label.textContent = 'Ready';
        row.querySelector<HTMLElement>('[data-assemble-tag]')?.classList.add('is-on');
        setCount(i + 1);
        if (toast && toastText) {
          toastText.textContent = i === rows.length - 1 ? 'Wave ready · policy applied' : `Tagged ${row.querySelector('strong')?.textContent ?? 'device'}`;
          toast.hidden = false;
        }
        await wait(120);
      }
      running = false;
    };

    const onReplay = () => {
      void run();
    };
    replay?.addEventListener('click', onReplay);
    cleanups.push(() => replay?.removeEventListener('click', onReplay));

    for (const wave of waves) {
      const onWave = () => {
        waves.forEach((w) => w.classList.toggle('is-active', w === wave));
        void run();
      };
      wave.addEventListener('click', onWave);
      cleanups.push(() => wave.removeEventListener('click', onWave));
    }

    if (reduced || typeof IntersectionObserver === 'undefined') {
      void run();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            void run();
            observer.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(panel);
      cleanups.push(() => observer.disconnect());
    }
  }

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    cleanups.forEach((fn) => fn());
  };
}

export function initMeshCanvas(root: ParentNode = document): () => void {
  const hosts = [...root.querySelectorAll<HTMLElement>('[data-mesh-canvas]')];
  if (!hosts.length) return () => undefined;

  const reduced = reduceMotion();
  const cleanups: Array<() => void> = [];

  for (const host of hosts) {
    const canvas = host.querySelector<HTMLCanvasElement>('[data-mesh-canvas-el]');
    if (!canvas) continue;
    if (reduced) {
      host.classList.add('is-static');
      canvas.remove();
      continue;
    }
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      host.classList.add('is-static');
      continue;
    }

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const blobs = [
      { x: 0.18, y: 0.22, r: 0.42, color: [99, 91, 255], speed: 0.00022, phase: 0 },
      { x: 0.78, y: 0.28, r: 0.38, color: [255, 90, 31], speed: 0.00018, phase: 1.7 },
      { x: 0.55, y: 0.72, r: 0.4, color: [0, 212, 200], speed: 0.0002, phase: 3.1 },
      { x: 0.32, y: 0.58, r: 0.28, color: [122, 115, 255], speed: 0.00026, phase: 4.4 },
    ];

    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const blob of blobs) {
        const t = now * blob.speed + blob.phase;
        const x = (blob.x + Math.sin(t) * 0.08) * w;
        const y = (blob.y + Math.cos(t * 0.9) * 0.07) * h;
        const radius = Math.max(w, h) * blob.r;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const [r, g, b] = blob.color;
        gradient.addColorStop(0, `rgba(${r},${g},${b},0.55)`);
        gradient.addColorStop(0.45, `rgba(${r},${g},${b},0.22)`);
        gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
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
  const stopAssemble = initAssembleConsole(root);
  const stopCursor = initCursorGlow(root);
  const stopParallax = initParallax(root);
  const stopStory = initScrollStory(root);
  const stopChart = initLiveChart(root);
  const stopTyping = initTyping(root);
  const stopMesh = initMeshCanvas(root);
  return () => {
    stopReveal();
    stopCounters();
    stopMagnetic();
    stopVideos();
    stopTour();
    stopTilt();
    stopAssemble();
    stopCursor();
    stopParallax();
    stopStory();
    stopChart();
    stopTyping();
    stopMesh();
  };
}
