import logo from '../assets/logo-full.webp';
import { productList, ranges } from '../constants';
import { gsap, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

const text =
  'Vexella Pharmaceuticals supplies prescription medicines and nutrition products to doctors, chemists and distributors.';

export default function About() {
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
        scrollTrigger: { trigger: q('.words')[0], start: 'top 84%', end: 'bottom 50%', scrub: 0.4 },
      },
    );
    gsap.from(q('.about-list li'), {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: { trigger: q('.about-list')[0], start: 'top 90%', once: true },
    });
    gsap.fromTo(
      q('.about-logo img'),
      { scale: 0.82 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'center center', scrub: 0.5 },
      },
    );
  });

  return (
    <section id="about" className="about" ref={ref}>
      <div className="wrap about-grid">
        <div className="about-logo">
          <img src={logo} alt="" width="544" height="403" loading="lazy" />
        </div>
        <div className="about-text">
          <h2>About Vexella Pharmaceuticals</h2>
          <p className="words">
            {text.split(' ').map((w, i) => (
              <span className="word" key={i}>
                {w}{' '}
              </span>
            ))}
          </p>
          <h3>{productList.length} products in {ranges.length} medical areas</h3>
          <ul className="about-list">
            {ranges.map((r) => (
              <li key={r.id}>
                <a href={href(`/range/${r.id}`)}>{r.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
