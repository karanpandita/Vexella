import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import ProductDialog from './ProductDialog';
import Tile from './Tile';
import { findProducts, forms, productList } from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';

const filters = [{ id: 'all', label: 'All' }, ...forms];

export default function Catalogue({ form, setForm, query, setQuery }) {
  const [open, setOpen] = useState(null);
  const deferred = useDeferredValue(query);
  const found = useMemo(() => findProducts(deferred, form), [deferred, form]);
  const filtered = form !== 'all' || deferred.trim() !== '';

  const ref = useMotion((section) => {
    const cards = section.querySelectorAll('.card');
    gsap.set(cards, { y: 56, opacity: 0 });
    ScrollTrigger.batch(cards, {
      start: 'top 94%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }),
    });
  });

  // Filtering changes the page height, so the sections below need new positions,
  // and a card that has not scrolled into view yet must not stay hidden.
  useEffect(() => {
    if (filtered) {
      const cards = ref.current.querySelectorAll('.card');
      if (cards.length) {
        gsap.killTweensOf(cards);
        gsap.set(cards, { clearProps: 'transform,opacity' });
      }
    }
    ScrollTrigger.refresh();
  }, [found, filtered, ref]);

  const clear = () => {
    setQuery('');
    setForm('all');
  };

  return (
    <section id="product" className="catalogue" ref={ref}>
      <div className="wrap catalogue-head">
        <h2>Our products</h2>
        <div className="search">
          <label htmlFor="search">Search by name or ingredient</label>
          <input
            id="search"
            type="search"
            autoComplete="off"
            spellCheck="false"
            placeholder="Nervex or azithromycin"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="filters">
        <div className="wrap filters-row" role="group" aria-label="Filter by form">
          {filters.map((f) => (
            <button
              type="button"
              key={f.id}
              aria-pressed={form === f.id}
              onClick={() => setForm(f.id)}
            >
              {f.label} <span>{findProducts('', f.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wrap">
        <p className="sr-only" role="status">
          Showing {found.length} of {productList.length} products
        </p>
        {found.length > 0 ? (
          <ul className="cards">
            {found.map((p) => (
              <li key={p.id} className="card">
                <button type="button" onClick={() => setOpen(p)} aria-haspopup="dialog">
                  <Tile product={p} sizes="(min-width: 700px) 300px, 130px" />
                  <span className="card-text">
                    <span className="card-name">{p.name}</span>
                    {p.composition && <span className="card-made">{p.composition}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>
              Nothing matches “{deferred.trim()}”{form !== 'all' && ' in this form'}.
            </p>
            <button type="button" className="button" onClick={clear}>
              Show all {productList.length} products
            </button>
          </div>
        )}
      </div>

      <ProductDialog product={open} onClose={() => setOpen(null)} />
    </section>
  );
}
