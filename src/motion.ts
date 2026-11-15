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
  return () => {
    stopReveal();
    stopCounters();
    stopMagnetic();
  };
}
