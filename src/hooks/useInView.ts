import { useEffect, useRef, useState } from 'react';

/** true once the element enters the viewport (like jquery.appear / wow.js). */
export function useInView<T extends HTMLElement>(threshold = 0) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}
