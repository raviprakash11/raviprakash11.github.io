import { useEffect, type RefObject } from 'react';

/** Equalises children marked [data-height] (the theme's data-auto-height behaviour). */
export function useEqualHeights(parent: RefObject<HTMLElement>) {
  useEffect(() => {
    const root = parent.current;
    if (!root) return;
    const apply = () => {
      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-height]'));
      items.forEach((el) => { el.style.height = ''; });
      const max = Math.max(0, ...items.map((el) => {
        const s = getComputedStyle(el);
        return el.offsetHeight + parseFloat(s.marginTop) + parseFloat(s.marginBottom);
      }));
      items.forEach((el) => { el.style.height = `${max}px`; });
    };
    apply();
    window.addEventListener('resize', apply);
    window.addEventListener('load', apply);
    document.fonts?.ready.then(apply);
    return () => { window.removeEventListener('resize', apply); window.removeEventListener('load', apply); };
  }, [parent]);
}
