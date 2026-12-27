import { useEffect, useState } from 'react';
import mark from '../assets/logo-mark.webp';
import { ScrollTrigger } from '../lib/gsap';
import { href } from '../lib/href';

const links = [
  { id: 'about', label: 'About us' },
  { id: 'product', label: 'Products' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ onHome }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  // Marks the link of the section on screen.
  useEffect(() => {
    if (!onHome) return undefined;
    const triggers = links.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => setCurrent((now) => (self.isActive ? id : now === id ? '' : now)),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [onHome]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-bar">
        <a href={onHome ? '#home' : href('/')} className="brand" onClick={() => setOpen(false)}>
          <img src={mark} alt="" width="58" height="48" />
          Vexella Pharmaceuticals
        </a>

        <nav id="menu" aria-label="Main" className={open ? 'menu is-open' : 'menu'}>
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={onHome ? `#${id}` : href(`/#${id}`)}
              aria-current={current === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
