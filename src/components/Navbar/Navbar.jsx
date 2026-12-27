import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m, useScroll, useSpring } from 'framer-motion';
import { navItems, site } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Icon } from '../Icon/Icon';
import './Navbar.css';

const SECTION_IDS = navItems.map((item) => item.id);
const SCROLLED_AFTER = 24;

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pointed, setPointed] = useState(null);
  const [marker, setMarker] = useState(null);
  const links = useRef({});
  const active = useActiveSection(SECTION_IDS, pathname === '/');
  const marked = pointed ?? active;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.3 });

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLLED_AFTER);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Slides one highlight between links instead of fading separate ones.
  useLayoutEffect(() => {
    const place = () => {
      const link = links.current[marked];
      if (link) setMarker({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener('resize', place);
  }, [marked]);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const closeOnDesktop = window.matchMedia('(min-width: 56rem)');
    const close = () => setOpen(false);

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    closeOnDesktop.addEventListener('change', close);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
      closeOnDesktop.removeEventListener('change', close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--floating' : ''} ${open ? 'nav--open' : ''}`}>
      <nav className="nav__bar" aria-label="Main">
        <Link className="nav__mark" to="/" onClick={close} aria-label={`${site.name}, home`}>
          <img src="/favicon.svg" width="32" height="32" alt="" />
          <span>{site.name}</span>
        </Link>

        <ul className="nav__links" onPointerLeave={() => setPointed(null)}>
          <li
            className={`nav__marker ${marked && marker ? 'is-visible' : ''}`}
            style={marker ? { width: marker.width, transform: `translateX(${marker.left}px)` } : undefined}
            aria-hidden="true"
          />
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                ref={(node) => { links.current[item.id] = node; }}
                className={`nav__link ${active === item.id ? 'is-active' : ''}`}
                to={`/#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setPointed(item.id)}
                onFocus={() => setPointed(item.id)}
                onBlur={() => setPointed(null)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <a className="nav__resume" href={site.resume} download>
          Resume <Icon name="download" size={15} />
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <m.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </nav>

      {open && (
        <div className="nav__sheet" id="mobile-menu">
          <ul>
            {navItems.map((item, index) => (
              <li key={item.id} style={{ '--i': index }}>
                <Link to={`/#${item.id}`} onClick={close}>{item.label}</Link>
              </li>
            ))}
            <li style={{ '--i': navItems.length }}><a href={site.resume} download onClick={close}>Resume</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
