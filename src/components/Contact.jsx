import CopyEmail from './CopyEmail';
import { EMAIL } from '../constants';
import { gsap, useMotion } from '../lib/gsap';

const places = [
  {
    label: 'Mumbai',
    lines: ['A/401, Raj Anmol 2, L.M Road,', 'Borivali (W), Mumbai 400103'],
    map: 'https://maps.google.com/?q=Raj%20Anmol%202,%20L.M%20Road,%20Borivali%20West,%20Mumbai%20400103',
  },
  {
    label: 'Administrative office, Jammu',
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
          strokeWidth="34"
        />
      </svg>
      <div className="wrap">
        <h2>Ask about a product</h2>
        <p className="contact-lead">
          Write to us with the product name, the strength and the quantity you need. If you are a
          chemist or a distributor, add your city.
        </p>
        <a className="email" href={`mailto:${EMAIL}`}>
          {user}
          <wbr />@{domain}
        </a>
        <CopyEmail />
        <div className="places">
          {places.map((p) => (
            <address key={p.label} className="place">
              <h3>{p.label}</h3>
              <p>
                {p.lines[0]}
                <br />
                {p.lines[1]}
              </p>
              <a href={p.map} target="_blank" rel="noreferrer">
                Open in Maps
              </a>
            </address>
          ))}
        </div>
        <div className="care">
          <h3>Taking one of our medicines?</h3>
          <p>
            Ask your doctor or pharmacist before you start, stop or change it. If you notice a side
            effect, tell them. You can also report it to the Pharmacovigilance Programme of India.
          </p>
        </div>
      </div>
    </section>
  );
}
