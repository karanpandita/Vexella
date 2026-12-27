import { useEffect, useRef } from 'react';
import { areas } from '../constants';
import { gsap, useMotion } from '../lib/gsap';
import { drawRibbon } from '../lib/ribbon';

const facts = [
  { value: 'April 2010', label: 'Started' },
  { value: 'About 50', label: 'Standard quality products' },
  { value: 'Nine', label: 'Therapeutic areas' },
];

// How the ribbon is turned at the top of the page, and once the landing has scrolled away.
const FIRST = { yaw: 0.62, pitch: -0.22, turn: 4 };
const LAST = { yaw: 0.16, pitch: 0.44, turn: 1.7 };

export default function Landing() {
  const canvas = useRef(null);
  const pose = useRef({ ...FIRST });
  const draw = useRef(() => {});

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext?.('2d');
    if (!ctx) return undefined;
    let waiting = 0;
    const paint = () => {
      waiting = 0;
      drawRibbon(ctx, el.width, pose.current);
    };
    draw.current = () => {
      waiting ||= requestAnimationFrame(paint);
    };
    const fit = () => {
      const size = Math.round(Math.min(1400, el.clientWidth * Math.min(2, window.devicePixelRatio || 1)));
      if (size > 0 && size !== el.width) {
        el.width = size;
        el.height = size;
        paint();
      }
    };
    fit();
    el.dataset.ready = '';
    window.addEventListener('resize', fit);
    return () => {
      window.removeEventListener('resize', fit);
      cancelAnimationFrame(waiting);
      draw.current = () => {};
    };
  }, []);

  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    const redraw = () => draw.current();
    // On load the ribbon swings into place. On scroll it keeps turning while the words move off.
    const swing = gsap.from(pose.current, {
      yaw: FIRST.yaw + 0.42,
      pitch: FIRST.pitch - 0.2,
      turn: FIRST.turn + 0.7,
      duration: 1.7,
      ease: 'power3.out',
      onUpdate: redraw,
    });
    const scrollTrigger = {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5,
      onUpdate: ({ progress }) => progress > 0.004 && swing.progress(1),
    };
    gsap.fromTo(
      pose.current,
      { ...FIRST },
      { ...LAST, ease: 'none', immediateRender: false, overwrite: false, onUpdate: redraw, scrollTrigger },
    );
    gsap.to(q('.landing-art'), {
      yPercent: 4, // any lower and the section edge would cut the ribbon off
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.5 },
    });
  });

  return (
    <section id="home" className="landing" ref={ref}>
      <div className="landing-art" aria-hidden="true">
        <canvas ref={canvas} width="1" height="1" />
      </div>
      <div id="about" className="wrap landing-copy">
        <h1>
          <span>
            <span>Vexella</span>
          </span>{' '}
          <span>
            <span>Pharmaceuticals</span>
          </span>
        </h1>
        <p className="landing-lead">
          An Indian pharmaceutical company and wholesale supplier. We develop, source and distribute
          therapies in India.
        </p>
        <p className="landing-links">
          <a className="button" href="#product">
            See our products
          </a>
          <a className="button button-line" href="#contact">
            Contact us
          </a>
        </p>
        <div className="landing-facts">
          <dl>
            {facts.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Our therapeutic areas">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
