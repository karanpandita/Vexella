import CopyEmail from './CopyEmail';
import { EMAIL } from '../constants';
import { gsap, useMotion } from '../lib/gsap';

const places = [
  {
    city: 'Mumbai',
    label: 'Office',
    lines: ['A/401, Raj Anmol 2, L.M Road,', 'Borivali (W), Mumbai 400103'],
    map: 'https://maps.google.com/?q=Raj%20Anmol%202,%20L.M%20Road,%20Borivali%20West,%20Mumbai%20400103',
  },
  {
    city: 'Jammu',
    label: 'Administrative office',
    lines: ['Plot 84/7A, Talab Tillo, Bohri,', 'Jammu 180002'],
    map: 'https://maps.google.com/?q=Talab%20Tillo,%20Bohri,%20Jammu%20180002',
  },
];

export default function Contact() {
  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    const ribbon = q('.contact-ribbon path')[0];
    const length = ribbon.getTotalLength();
    gsap.fromTo(
      ribbon,
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 75%', end: 'bottom bottom', scrub: 0.5 },
      },
    );
    gsap.from(q('.place'), {
      y: 70,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: q('.places')[0], start: 'top 88%', once: true },
    });
  });

  const [user, domain] = EMAIL.split('@');

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="wrap">
        <div className="contact-panel">
          <svg
            className="contact-ribbon"
            viewBox="0 0 1440 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M700 -60C900 60 1240 40 1290 210C1340 390 1030 420 1010 270C990 120 1260 110 1520 330"
              fill="none"
              stroke="#f6a02c"
            />
          </svg>
          <h2>Contact us</h2>
          <p className="contact-lead">
            For product and trade enquiries, write with the product name, the strength and the
            quantity you need. Chemists and distributors, please add your city.
          </p>
          <a className="email" href={`mailto:${EMAIL}`}>
            {user}
            <wbr />@{domain}
          </a>
          <CopyEmail />
          <div className="places">
            {places.map((p) => (
              <address key={p.city} className="place">
                <a href={p.map} target="_blank" rel="noreferrer">
                  <span>
                    <span className="place-label">{p.label}</span>
                    <span className="place-city">{p.city}</span>
                    <span className="place-lines">
                      {p.lines[0]}
                      <br />
                      {p.lines[1]}
                    </span>
                  </span>
                  <span className="place-pin">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21.2s6.8-6 6.8-11.2a6.8 6.8 0 0 0-13.6 0c0 5.2 6.8 11.2 6.8 11.2z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    <span className="sr-only">Open in Maps</span>
                  </span>
                </a>
              </address>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
