import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { cleanName, findProducts, forms, productList } from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

// Without a search or a filter the list starts with this many products.
const FIRST = 12;

const filters = [{ id: 'all', label: 'All' }, ...forms];

// Every product as a line of text. The packs are on the shelf above.
export default function Finder() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [all, setAll] = useState(false);
  const deferred = useDeferredValue(query);
  const found = useMemo(() => findProducts(deferred, filter), [deferred, filter]);
  const filtered = filter !== 'all' || deferred.trim() !== '';
  const shown = filtered || all ? found : found.slice(0, FIRST);

  const ref = useMotion((section) => {
    gsap.from(section.querySelectorAll('.finder-head, .filters-row, .lines'), {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: section, start: 'top 72%', once: true },
    });
  });

  // Filtering changes the page height, so the sections below need new positions.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [shown.length]);

  const clear = () => {
    setQuery('');
    setFilter('all');
  };

  return (
    <section id="find" className="finder" ref={ref}>
      <div className="wrap finder-head">
        <h2>Find a product</h2>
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

      <div className="wrap">
        <p className="sr-only" role="status">
          Showing {shown.length} of {productList.length} products
        </p>
        {found.length > 0 ? (
          <ul className="lines">
            {shown.map((p) => (
              <li key={p.id} className="line">
                <a href={href(`/products/${p.slug}`)}>
                  <span className="line-name">{cleanName(p)}</span>
                  <span className="line-made">{p.composition || p.onPack || p.kind}</span>
                  {p.rx && <span className="card-rx">Prescription medicine</span>}
                  {p.warning && <span className="card-warning">{p.warning}</span>}
                </a>
              </li>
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
