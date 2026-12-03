'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { NAV, SITE } from '@/data/content';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { scrollToId } from '@/lib/scroll';

const IDS = NAV.map((n) => n.href.slice(1));

export default function Header() {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // same offset the theme used: fixed header height - 20
  const getOffset = useCallback(() => (headerRef.current?.offsetHeight ?? 0) - 20, []);
  const active = useScrollSpy(IDS, getOffset);

  useEffect(() => {
    const onScroll = () => {
      document.body.classList.toggle('page-on-scroll', window.scrollY > 60);
      setCollapsed(window.scrollY > 150);
      setOpen((o) => (o ? false : o)); // menu closes when the page scrolls
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e: MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(href.slice(1), getOffset(), 600);
  };

  return (
    <header ref={headerRef} className={`header navbar-fixed-top${collapsed ? ' top-nav-collapse' : ''}`}>
      <nav className="navbar" role="navigation">
        <div className="container">
          <div className="menu-container js_nav-item">
            <button type="button" className={`navbar-toggle${open ? '' : ' collapsed'}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <span className="sr-only">Toggle navigation</span>
              <span className="toggle-icon" />
            </button>
            <div className="logo">
              <a className="logo-wrap" href="#body" onClick={(e) => go(e, '#body')}>
                <img className="logo-img" src={SITE.logo} alt="RP Logo" />
              </a>
            </div>
          </div>

          <div className={`collapse navbar-collapse nav-collapse${open ? ' in' : ''}`}>
            <div className="menu-container">
              <ul className="nav navbar-nav navbar-nav-right">
                {NAV.map(({ label, href }) => (
                  <li key={href} className={`js_nav-item nav-item${active === href.slice(1) ? ' active' : ''}`}>
                    <a className="nav-item-child nav-item-hover" href={href} onClick={(e) => go(e, href)}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
