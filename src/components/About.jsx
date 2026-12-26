import { gsap, useMotion } from '../lib/gsap';

const range = [
  'Nutritional supplements and vitamins',
  'Iron compounds',
  'Enzymes',
  'Haemostatics',
  'Anti-allergens',
  'Anti-virals',
  'Muscle relaxants',
];

export default function About() {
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
          <h2>About us</h2>
          <p>
            Vexella Pharmaceuticals Pvt Ltd is a private limited company in general medicines,
            pharmaceutical medicines and medical tablets. Our tablets have an exact composition of
            active ingredients that ensures a high level of effectiveness and purity. These
            medicines are highly recommended and prescribed by doctors for treating various
            ailments.
          </p>
          <p>
            Our medicines conform to international standards of quality and are sourced from
            carefully selected vendors.
          </p>
        </div>
        <div>
          <h3 id="range-title">Our medicines include</h3>
          <ul className="range" aria-labelledby="range-title">
            {range.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
