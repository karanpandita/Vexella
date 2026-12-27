import { useRef } from 'react';
import { cleanName, packSrcSet, packUrl, productList, ranges } from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

// The packs on the shelf, by range. Only clear photos: every word on them can be read.
// h: height next to the tallest pack. r: width divided by height.
// photo: another picture of the pack, when the product's own one shows more than the box.
const shelf = {
  'anti-infectives': [
    { pack: 'VEXEZONE', h: 0.86, r: 1.299 },
    { pack: 'CLINRON', h: 0.62, r: 1.859 },
    { pack: 'MEROVEX', h: 0.96, r: 0.805 },
    { pack: 'VEXEPENEM', h: 0.84, r: 0.958 },
    { pack: 'TAZOVEX', h: 1, r: 0.713 },
    { pack: 'VEXETAZ', h: 0.98, r: 0.707 },
    { pack: 'BUTACEF', photo: 'BUTACEF1', h: 0.92, r: 0.723 },
  ],
  gastroenterology: [{ pack: 'RABIVEXD', h: 0.7, r: 1.608 }],
  'respiratory-and-allergy': [{ pack: 'VEXOTUS', h: 1, r: 0.363 }],
  'neurology-and-pain': [{ pack: 'NERVEXG', h: 0.62, r: 1.818 }],
  'vitamins-and-nutrition': [
    { pack: 'VEXQ', h: 0.86, r: 1.002 },
    { pack: 'NERVEX', h: 0.92, r: 0.903 },
    { pack: 'CALIVEX', h: 0.66, r: 1.558 },
    { pack: 'CALIVEXPLUS', h: 0.8, r: 1.01 },
    { pack: 'NERVEX25', h: 0.84, r: 1.104 },
    { pack: 'VEXOFIT', h: 0.96, r: 0.681 },
  ],
};

const chapters = ranges
  .filter((range) => shelf[range.id])
  .map((range) => ({
    ...range,
    packs: shelf[range.id].map((item) => ({
      ...item,
      photo: item.photo ?? item.pack,
      product: productList.find((p) => p.pack === item.pack),
    })),
  }));

const clamp = gsap.utils.clamp(0, 1);
// Short screens, such as a phone on its side, scroll the shelf by hand instead.
const TALL = '(min-height: 520px)';

export default function Walk() {
  const goTo = useRef(null);

  const ref = useMotion((section) => {
    const pin = section.querySelector('.walk-pin');
    const track = section.querySelector('.walk-track');
    const packs = [...section.querySelectorAll('.stand')];
    const parts = [...section.querySelectorAll('.chapter')];
    const intro = section.querySelector('.walk-intro');
    const bars = [...section.querySelectorAll('.walk-nav button')];
    const view = () => pin.clientWidth;
    const distance = () => Math.max(1, track.scrollWidth - view());

    let middles = [];
    let spans = [];
    const measure = () => {
      const from = track.getBoundingClientRect().left;
      middles = packs.map((el) => {
        const box = el.getBoundingClientRect();
        return box.left - from + box.width / 2;
      });
      spans = parts.map((el) => {
        const box = el.getBoundingClientRect();
        return [box.left - from, box.width];
      });
    };

    // The pack in the middle of the screen stands forward and shows its name.
    const show = () => {
      const x = Number(gsap.getProperty(track, 'x'));
      const eye = view() / 2 - x;
      // On phones and tablets the heading stays while the packs pass under it.
      gsap.set(intro, { x: view() > 900 ? 0 : -x });
      packs.forEach((el, i) => {
        const near = clamp(1 - Math.abs(middles[i] - eye) / (view() * 0.5 + 120));
        el.style.setProperty('--near', (near * near * (3 - 2 * near)).toFixed(3));
      });
      let now = 0;
      spans.forEach(([left, width], i) => {
        const done = clamp((eye - left) / width);
        bars[i].style.setProperty('--done', done.toFixed(3));
        if (eye >= left) now = i;
      });
      bars.forEach((bar, i) => bar.toggleAttribute('data-now', i === now));
    };

    // The shelf hides most packs, so the browser would load each one only as it slides in.
    // This asks for all of them a little before the shelf is on the screen.
    ScrollTrigger.create({
      trigger: section,
      start: 'top 190%',
      once: true,
      onEnter: () => {
        section.querySelectorAll('.stand img').forEach((img) => {
          img.loading = 'eager';
        });
        section.dataset.near = '';
      },
    });

    const walk = gsap.to(track, { x: () => -distance(), ease: 'none', onUpdate: show });
    const trigger = ScrollTrigger.create({
      animation: walk,
      trigger: pin,
      pin: true,
      start: 'top top',
      end: () => `+=${distance() * (view() > 900 ? 0.8 : 0.65)}`,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onRefresh: () => {
        measure();
        show();
      },
    });

    gsap.from(section.querySelectorAll('.stand a'), {
      yPercent: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 55%', once: true },
    });

    // Scrolls the page to the place where `el` stands in the middle.
    const middleOf = (el) => {
      const box = el.getBoundingClientRect();
      const at = box.left - track.getBoundingClientRect().left + Math.min(box.width, view()) / 2;
      const part = clamp((at - view() / 2) / distance());
      return trigger.start + part * (trigger.end - trigger.start);
    };
    goTo.current = (el) => window.scrollTo({ top: middleOf(el), behavior: 'smooth' });
    const onFocus = (e) => {
      const stand = e.target.closest('.stand, .chapter-head');
      pin.scrollLeft = 0;
      if (stand && e.target.matches(':focus-visible')) window.scrollTo({ top: middleOf(stand) });
    };
    pin.addEventListener('focusin', onFocus);
    return () => {
      goTo.current = null;
      pin.removeEventListener('focusin', onFocus);
      packs.forEach((el) => el.style.removeProperty('--near'));
    };
  }, TALL);

  const jump = (id) => {
    const el = document.getElementById(`shelf-${id}`);
    if (goTo.current) goTo.current(el);
    else el.scrollIntoView({ block: 'nearest', inline: 'start' });
  };

  return (
    <section id="product" className="walk" ref={ref}>
      <div className="walk-pin">
        <div className="walk-track">
          <div className="walk-intro">
            <h2>Our products</h2>
            <p>From injectable antibiotics to vitamins.</p>
          </div>
          {chapters.map((c) => (
            <section key={c.id} className="chapter" aria-labelledby={`shelf-${c.id}`}>
              <div className="chapter-head">
                <h3 id={`shelf-${c.id}`}>{c.label}</h3>
                <p>{c.text}</p>
                <a href={href(`/range/${c.id}`)}>
                  See the full range
                  <span className="sr-only"> of {c.label.toLowerCase()}</span>
                </a>
              </div>
              <ul>
                {c.packs.map(({ photo, h, r, product }) => (
                  <li key={photo} className="stand" style={{ '--h': h, '--r': r }}>
                    <a href={href(`/products/${product.slug}`)}>
                      <span className="stand-box">
                        <img
                          src={packUrl(photo, true)}
                          srcSet={packSrcSet(photo)}
                          sizes={`(min-width: 900px) ${Math.round(h * r * 480)}px, ${Math.round(h * r * 300)}px`}
                          alt={`${cleanName(product)} pack`}
                          loading="lazy"
                          decoding="async"
                          draggable="false"
                        />
                        <span
                          className="stand-mirror"
                          aria-hidden="true"
                          style={{ '--pack': `url(${packUrl(photo, true)})` }}
                        />
                      </span>
                      <span className="stand-text">
                        <span className="stand-name">{cleanName(product)}</span>
                        <span>{product.actives.slice(0, 3).join(', ')}{product.actives.length > 3 && ' and more'}</span>
                        {product.rx && <span className="card-rx">Prescription medicine</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <div className="walk-end">
            <p>There are more products in the list.</p>
            <a className="button" href="#find">
              Find a product
            </a>
          </div>
        </div>
        <div className="wrap walk-nav" role="group" aria-label="Go to a range">
          {chapters.map((c) => (
            <button type="button" key={c.id} onClick={() => jump(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
