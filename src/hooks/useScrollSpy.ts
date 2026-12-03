import { useEffect, useState } from 'react';

/** Bootstrap-scrollspy equivalent: id of the section the page is currently in. */
export function useScrollSpy(ids: readonly string[], getOffset: () => number) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + getOffset() + 2;
      const atBottom = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 1;
      let current = ids[0];
      if (atBottom) current = ids[ids.length - 1];
      else ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [ids, getOffset]);
  return active;
}
