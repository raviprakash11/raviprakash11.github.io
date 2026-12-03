const swing = (p: number) => 0.5 - Math.cos(p * Math.PI) / 2; // jQuery "swing" easing

/** Animated window scroll (replaces $('html, body').animate({scrollTop})). */
export function animateScrollTo(target: number, duration: number) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || duration <= 0) return window.scrollTo(0, target);
  const from = window.scrollY;
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + (target - from) * swing(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function scrollToId(id: string, offset: number, duration = 600) {
  const el = document.getElementById(id);
  if (!el) return;
  animateScrollTo(el.getBoundingClientRect().top + window.scrollY - offset, duration);
}
