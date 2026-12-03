'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { animateScrollTo } from '@/lib/scroll';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [faded, setFaded] = useState(false);

  useEffect(() => {
    const onScroll = () => { setVisible(window.scrollY > 300); setFaded(window.scrollY > 1200); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = (e: MouseEvent) => { e.preventDefault(); animateScrollTo(0, 700); };

  return (
    <a href="#body" onClick={toTop} className={`js-back-to-top back-to-top${visible ? ' back-to-top-is-visible' : ''}${visible && faded ? ' back-to-top-fade-out' : ''}`}>
      Top
    </a>
  );
}
