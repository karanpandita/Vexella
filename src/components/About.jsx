import { inRange, ranges } from '../constants';
import { gsap, useMotion } from '../lib/gsap';
import { href } from '../lib/href';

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
          <h2>About Vexella Pharmaceuticals</h2>
          <p>
            Vexella Pharmaceuticals Pvt Ltd is a private limited company based in Borivali West,
            Mumbai, with an administrative office in Jammu.
          </p>
          <p>
            Our products are prescription medicines and nutrition products in five areas, supplied as
            injections, capsules, tablets, syrups, drops, sachets and powder.
          </p>
        </div>
        <div>
          <h3 id="range-title">Our range</h3>
          <ul className="range" aria-labelledby="range-title">
            {ranges.map((r) => (
              <li key={r.id}>
                <a href={href(`/range/${r.id}`)}>
                  <span className="range-name">{r.label}</span>
                  <span>{inRange(r.id).length} products</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
