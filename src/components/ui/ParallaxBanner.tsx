'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { isMobileDevice } from '@/lib/device';

const SPEED = 0.2; // same default as parallax.js

/** React port of parallax.js: background image moves at 20% of the page speed (static on mobile). */
export default function ParallaxBanner({ image, children }: { image: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const m = isMobileDevice();
    setMobile(m);
    if (m) return;
    const update = () => {
      const b = box.current, l = layer.current;
      if (!b || !l) return;
      const winH = window.innerHeight, boxH = b.offsetHeight;
      const imgH = boxH + (1 - SPEED) * (winH + boxH);
      const rel = -(imgH - boxH) / 2 + (SPEED - 1) * (b.getBoundingClientRect().top - (winH - boxH) / 2);
      l.style.height = `${imgH}px`;
      l.style.transform = `translate3d(0, ${rel}px, 0)`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const bg = `url(${image})`;
  return (
    <div ref={box} className="promo-banner parallax-window"
      style={{ position: 'relative', overflow: 'hidden', ...(mobile ? { backgroundImage: bg, backgroundSize: 'cover', backgroundPosition: 'center' } : {}) }}>
      {!mobile && <div ref={layer} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: '100%', backgroundImage: bg, backgroundSize: 'cover', backgroundPosition: 'center', willChange: 'transform' }} />}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}
