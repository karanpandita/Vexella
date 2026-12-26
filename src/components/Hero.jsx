import Pack from './Pack';
import { productList } from '../constants';
import { gsap, useMotion } from '../lib/gsap';

// h: height next to the tallest pack. r: width divided by height.
const lineup = [
  { pack: 'NERVEX25', h: 0.7, r: 1.104 },
  { pack: 'VEXOFITS', h: 1, r: 0.341 },
  { pack: 'CALIVEX', h: 0.52, r: 1.558 },
  { pack: 'VEXCOF', h: 0.92, r: 0.802 },
  { pack: 'MEROVEX', h: 0.8, r: 0.805 },
  { pack: 'VEXEZONE', h: 0.86, r: 1.299 },
  { pack: 'VEXQ', h: 0.54, r: 1.6 },
  { pack: 'VEXOTUS', h: 0.84, r: 0.761 },
  { pack: 'NERVEX', h: 0.8, r: 0.903 },
  { pack: 'RABIVEXD', h: 0.52, r: 1.608 },
  { pack: 'VEXOFIT', h: 0.74, r: 0.681 },
  { pack: 'VEXEPENEM', h: 0.7, r: 0.958 },
];

export default function Hero() {
  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    const ribbon = q('.ribbon path')[0];
    const length = ribbon.getTotalLength();

    // On load: the words rise, the packs land on the shelf, the ribbon draws itself.
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from(q('h1 span > span'), { yPercent: 110, duration: 0.9, stagger: 0.09 })
      .from(
        q('.lineup li'),
        { yPercent: 118, duration: 0.95, stagger: { each: 0.05, from: 'center' } },
        0.15,
      )
      .from(q('.hero-side'), { y: 24, opacity: 0, duration: 0.7 }, 0.35)
      .fromTo(
        ribbon,
        { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' },
        0.3,
      );

    // On scroll: the shelf slides past while the words hang back.
    const scrollTrigger = { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 };
    gsap.to(q('.lineup'), { xPercent: -16, ease: 'none', scrollTrigger });
    gsap.to(q('.hero-copy'), { y: 90, ease: 'none', scrollTrigger });
    gsap.to(q('.ribbon'), { xPercent: 7, yPercent: -8, ease: 'none', scrollTrigger });
  });

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="wrap hero-copy">
        <h1>
          <span>
            <span>Every pack,</span>
          </span>{' '}
          <span>
            <span>and what’s in it</span>
          </span>
        </h1>
        <div className="hero-side">
          <p>
            Vexella Pharmaceuticals supplies medicines and nutrition products. Look up any of them
            here by name or ingredient.
          </p>
          <a className="button" href="#product">
            See all {productList.length} products
          </a>
        </div>
      </div>

      <div className="shelf">
        <svg className="ribbon" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbon-fill" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
              <stop offset="0" stopColor="#f6a02c" />
              <stop offset=".5" stopColor="#ffc46b" />
              <stop offset="1" stopColor="#ef8e17" />
            </linearGradient>
          </defs>
          <path
            d="M-80 330C90 90 300 -20 420 150C530 306 610 470 760 420C930 362 900 40 1110 60C1290 78 1320 300 1540 130"
            fill="none"
            stroke="url(#ribbon-fill)"
            strokeWidth="34"
          />
        </svg>
        <ul className="lineup" aria-label="Some of the Vexella packs">
          {lineup.map(({ pack, h, r }) => (
            <li key={pack} style={{ '--h': h, '--r': r }}>
              <Pack
                pack={pack}
                alt={productList.find((p) => p.pack === pack).name}
                sizes="(min-width: 900px) 420px, 240px"
                eager
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
