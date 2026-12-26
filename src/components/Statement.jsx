import { forms, productList, ranges } from '../constants';
import { gsap, useMotion } from '../lib/gsap';

const text =
  'Vexella Pharmaceuticals brings antibiotics, gastroenterology, respiratory, neurology and nutrition products together under one name.';

const numbers = [
  [productList.length, 'products'],
  [ranges.length, 'medical areas'],
  [forms.length, 'product forms'],
  [2, 'offices, in Mumbai and Jammu'],
];

export default function Statement() {
  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    // The words darken one by one as the paragraph moves up the screen.
    gsap.fromTo(
      q('.word'),
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: q('p')[0], start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
      },
    );
    // The numbers count up once.
    gsap.from(q('dt'), {
      textContent: 0,
      duration: 1.4,
      ease: 'power2.out',
      snap: { textContent: 1 },
      stagger: 0.08,
      scrollTrigger: { trigger: q('dl')[0], start: 'top 88%', once: true },
    });
  });

  return (
    <section className="statement" ref={ref} aria-label="Vexella in brief">
      <div className="wrap">
        <p>
          {text.split(' ').map((w, i) => (
            <span className="word" key={i}>
              {w}{' '}
            </span>
          ))}
        </p>
        <dl className="numbers">
          {numbers.map(([n, label]) => (
            <div key={label}>
              <dt>{n}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
