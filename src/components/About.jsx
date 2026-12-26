import { findProducts, groups } from '../constants';
import { gsap, useMotion } from '../lib/gsap';

const range = groups.map((g) => ({ ...g, count: findProducts('', g.id).length }));

export default function About({ onShow }) {
  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    gsap.from(q('.about-text > *'), {
      y: 48,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 65%', once: true },
    });

    // Each line lights up and slides in as it nears the middle of the screen.
    q('.range li').forEach((line) => {
      gsap.fromTo(
        line,
        { opacity: 0.4, x: 0 },
        {
          opacity: 1,
          x: 24,
          ease: 'none',
          scrollTrigger: { trigger: line, start: 'top 84%', end: 'top 54%', scrub: 0.3 },
        },
      );
    });
  });

  return (
    <section id="about" className="about" ref={ref}>
      <div className="wrap about-grid">
        <div className="about-text">
          <h2>About Vexella</h2>
          <p>
            Vexella Pharmaceuticals Pvt Ltd is a private limited company in Borivali West, Mumbai,
            with an administrative office in Jammu.
          </p>
          <p>
            Our list runs from antibiotic injections to multivitamin drops. We show what each
            product contains, and we answer questions about any of them by email.
          </p>
        </div>
        <div>
          <h3 id="range-title">What we supply</h3>
          <ul className="range" aria-labelledby="range-title">
            {range.map((r) => (
              <li key={r.id}>
                <button type="button" onClick={() => onShow(r.id)}>
                  {r.label}
                  {'\u00a0'}
                  <span>{r.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
