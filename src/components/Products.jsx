import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  cleanName,
  designSrcSet,
  designUrl,
  findProducts,
  packSrcSet,
  packUrl,
  productList,
} from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

// The order on the page. To move a product, move its line. Products without a photo always come
// after all the others, so one moves up by itself when its photo is added.
const order = [
  'vexezone-1-5-injection',
  'vexepenem-1gm-injection',
  'merovex-1-5-injection',
  'nervex-2-5-injection',
  'vexetaz-4-5-injection',
  'nervex-g-tablets',
  'calivex-plus-capsules',
  'tazovex-4-5-injection',
  'butacef-1gm-injection',
  'clinron-600-injection',
  'vexotus-d-syrup',
  'vexotus-syrup-60-ml',
  'vexofit-drops',
  'vex-q10-capsules',
  'nervex-capsules',
  'rabivex-d-capsules',
  'calivex-d3-tablets',
  'rabivex-ls-capsules',
  'itravex-200-capsules',
  'cypovex-syrup',
  'gabavex-nt-400-tablets',
  'vex-gold-capsules',
  'vex-cof-syrup',
  'aceclovex-sp',
  'nervex-p-capsules',
  'vexofit-syrup',
  'vexogut-sachet',
  'vex-kast-tablets',
  'azivex-500-tablets',
  'rifavax-400-tablets',
  'farovax-300-tablets',
  'azivex-250',
  'azivex-100',
  'azivex-200-suspension',
  'protivex-powder',
  'esovex-d-capsules',
  'aceclovex-th-tablets',
];
// Another picture of the pack, when the product's own one shows more than the box.
const photos = { BUTACEF: 'BUTACEF1' };

// Width divided by height of each photo, so that the pack keeps its place while the photo loads.
const ratios = {
  VEXEZONE: 1.299,
  CLINRON: 1.859,
  MEROVEX: 0.805,
  VEXETAZ: 0.707,
  NERVEXG: 1.818,
  CALIVEXPLUS: 1.010,
  VEXOTUS: 0.363,
  VEXOTUS60: 0.372,
  VEXOFIT: 0.681,
  TAZOVEX: 0.713,
  VEXEPENEM: 0.958,
  VEXQ: 1.002,
  NERVEX: 0.903,
  BUTACEF1: 0.723,
  NERVEX25: 1.104,
  RABIVEXD: 1.608,
  CALIVEX: 1.558,
  RABIVEX: 1.712,
  VEXGOLD: 1.592,
  VEXCOF: 0.802,
  VEXOFITS: 0.341,
  VEXOGUT: 1.000,
  RIFAVAX: 1.237,
  FAROVAX: 2.100,
  // Drawn boxes, by the product's address
  'gabavex-nt-400-tablets': 1.551,
  'aceclovex-sp': 1.551,
  'nervex-p-capsules': 1.551,
  'vex-kast-tablets': 1.551,
  'azivex-500-tablets': 1.326,
  'azivex-250': 1.326,
  'esovex-d-capsules': 1.551,
  'aceclovex-th-tablets': 1.551,
  'itravex-200-capsules': 1.326,
  'cypovex-syrup': 0.363,
  'azivex-100': 0.363,
  'azivex-200-suspension': 0.363,
  'protivex-powder': 0.774,
};

// Keeps a strength such as 500 Mg on one line.
const together = (text) =>
  text.replace(/\s+/g, ' ').replace(/(\d) (?=(?:mg|mcg|ml|gm)\b)/gi, '$1\u00a0');

const groups = [
  { id: 'all', label: 'All' },
  { id: 'injections', label: 'Injections', forms: ['injection'] },
  { id: 'tablets', label: 'Tablets and capsules', forms: ['tablet', 'capsule'] },
  { id: 'syrups', label: 'Syrups and drops', forms: ['liquid'] },
  { id: 'powders', label: 'Powders and sachets', forms: ['powder'] },
];

const place = (p) =>
  (p.pack ? 0 : 1000) + (order.includes(p.slug) ? order.indexOf(p.slug) : order.length);
const ordered = [...productList].sort((a, b) => place(a) - place(b));

function Picture({ product: p }) {
  if (!p.pack && !p.designed) {
    // Neither a photo nor a drawn box: the brand name alone.
    return (
      <span className="item-word" aria-hidden="true">
        {cleanName(p).replace(/\s*-\s*/, '-').split(' ')[0]}
      </span>
    );
  }
  const photo = p.designed ? p.slug : (photos[p.pack] ?? p.pack);
  const ratio = ratios[photo] ?? 1;
  return (
    <>
      <span
        className="item-pack"
        data-framed={p.framed}
        data-designed={p.designed || undefined}
        style={{ width: `${Math.min(84, (p.designed ? 72 : 78) * ratio).toFixed(1)}%`, aspectRatio: ratio }}
      >
        <img
          src={p.designed ? designUrl(photo) : packUrl(photo, true)}
          srcSet={p.designed ? designSrcSet(photo) : packSrcSet(photo)}
          sizes="(min-width: 1000px) 230px, (min-width: 700px) 26vw, 40vw"
          alt={p.designed ? `${cleanName(p)}, drawing of a pack` : `${cleanName(p)} pack`}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </span>
      {p.designed && <span className="tile-note">Actual pack may differ</span>}
    </>
  );
}

export default function Products() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const deferred = useDeferredValue(query);
  const found = useMemo(() => {
    const { forms } = groups.find((g) => g.id === group);
    return new Set(findProducts(deferred).filter((p) => !forms || forms.includes(p.form)));
  }, [deferred, group]);

  // Each pack rises into its place while its row comes up the screen.
  const ref = useMotion((section) => {
    section.querySelectorAll('.item').forEach((item) => {
      gsap.from(item.querySelector('.item-pack, .item-word'), {
        yPercent: 30,
        scale: 0.78,
        opacity: 0.15,
        ease: 'power1.out',
        scrollTrigger: { trigger: item, start: 'top 100%', end: 'top 78%', scrub: 0.4 },
      });
    });
  });

  // A search changes the page height, so the sections below need new positions.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [found]);

  const text = deferred.trim();
  const picked = text !== '' || group !== 'all';
  const clear = () => {
    setQuery('');
    setGroup('all');
  };

  return (
    <section
      id="product"
      className="products"
      ref={ref}
      aria-labelledby="products-title"
      data-picked={picked || undefined}
    >
      <div className="wrap">
        <div className="products-head">
          <h2 id="products-title">Our products</h2>
          <div className="search">
            <label htmlFor="search" className="sr-only">
              Search by name or salt
            </label>
            <input
              id="search"
              type="search"
              autoComplete="off"
              spellCheck="false"
              placeholder="Search by name or salt"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="picks" role="group" aria-label="Show">
          {groups.map((g) => (
            <button
              type="button"
              key={g.id}
              aria-pressed={group === g.id}
              onClick={() => setGroup(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {picked && (found.size > 0 ? 'The page shows the products that match.' : 'No product matches.')}
        </p>
        <ul className="items">
          {ordered.map((p) => (
            <li key={p.id} className="item" hidden={!found.has(p)}>
              <a href={href(`/products/${p.slug}`)}>
                <span className="item-tile">
                  <Picture product={p} />
                </span>
                <span className="item-name">{together(cleanName(p))}</span>
                <span className="item-salt">
                  {together(p.composition || p.onPack || p.kind)}
                </span>
                {p.rx && <span className="card-rx">Prescription medicine</span>}
                {p.warning && <span className="card-warning">{p.warning}</span>}
              </a>
            </li>
          ))}
        </ul>
        {found.size === 0 && (
          <div className="empty">
            <p>
              Nothing matches “{text}”
              {group !== 'all' && ` in ${groups.find((g) => g.id === group).label.toLowerCase()}`}.
            </p>
            <button type="button" className="button" onClick={clear}>
              Clear the search
            </button>
          </div>
        )}
        <p className="note">
          Medicines marked as prescription are sold only on a doctor’s prescription. If a product
          has no mark, go by its label or ask a pharmacist.
        </p>
      </div>
    </section>
  );
}
