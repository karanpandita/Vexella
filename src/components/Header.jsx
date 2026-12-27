import { useEffect, useState } from 'react';
import mark from '../assets/logo-mark.webp';
import { ScrollTrigger } from '../lib/gsap';
import { href } from '../lib/href';

const links = [
  { id: 'about', label: 'About us' },
  { id: 'product', label: 'Products' },
  { id: 'contact', label: 'Contact us' },
];

export default function Header({ onHome }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  // On a phone the first screen shows the logo and the name itself, so the bar
  // leaves them out until the name reaches it.
  const [atTop, setAtTop] = useState(onHome);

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
    if (!onHome || !('IntersectionObserver' in window)) return undefined;
    const watch = new IntersectionObserver(([name]) => setAtTop(name.intersectionRatio > 0.98), {
      rootMargin: '-66px 0px 400px 0px',
      threshold: [0.98, 1],
    });
    watch.observe(document.querySelector('.landing h1'));
    return () => watch.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header" data-top={(atTop && !open) || undefined}>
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
