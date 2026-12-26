import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import Card from './Card';
import { findProducts, forms, productList } from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

// Without a search or a filter the page starts with this many products.
const FIRST = 12;

const filters = [{ id: 'all', label: 'All' }, ...forms];

export default function Catalogue({ filter, setFilter, query, setQuery }) {
  const deferred = useDeferredValue(query);
  const found = useMemo(() => findProducts(deferred, filter), [deferred, filter]);
  const filtered = filter !== 'all' || deferred.trim() !== '';
  const [all, setAll] = useState(false);
  const shown = filtered || all ? found : found.slice(0, FIRST);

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
    // Each pack rises into place as its card moves up the screen.
    cards.forEach((card) => {
      gsap.fromTo(
        card.querySelector('.tile > *'),
        { yPercent: 22 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 45%', scrub: 0.5 },
        },
      );
    });
  });

  // Filtering changes the page height, so the sections below need new positions,
  // and a card that has not scrolled into view yet must not stay hidden.
  useEffect(() => {
    if (filtered || all) {
      const cards = ref.current.querySelectorAll('.card');
      if (cards.length) {
        gsap.killTweensOf(cards);
        gsap.set(cards, { clearProps: 'transform,opacity' });
      }
    }
    ScrollTrigger.refresh();
  }, [found, filtered, all, ref]);

  const clear = () => {
    setQuery('');
    setFilter('all');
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
        <div className="wrap filters-row" role="group" aria-label="Filter products">
          {filters.map((f) => (
            <button
              type="button"
              key={f.id}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span>{findProducts('', f.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wrap">
        <p className="sr-only" role="status">
          Showing {shown.length} of {productList.length} products
        </p>
        {found.length > 0 ? (
          <ul className="cards">
            {shown.map((p) => (
              <Card key={p.id} product={p} />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>
              Nothing matches “{deferred.trim()}”{filter !== 'all' && ` in ${filters.find((f) => f.id === filter).label.toLowerCase()}`}.
            </p>
            <button type="button" className="button" onClick={clear}>
              Show all {productList.length} products
            </button>
          </div>
        )}
        {shown.length < found.length && (
          <p className="more">
            <button type="button" className="button button-line" onClick={() => setAll(true)}>
              Show all {found.length} products
            </button>
          </p>
        )}
        <p className="note">
          Medicines marked as prescription are sold only on a doctor’s prescription. If a product
          has no mark, go by its label or ask a pharmacist.{' '}
          <a href={href('/products')}>See the full list with compositions</a>
        </p>
      </div>
    </section>
  );
}
