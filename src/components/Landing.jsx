import { useEffect, useRef } from 'react';
import { gsap, useMotion } from '../lib/gsap';
import { drawLogo } from '../lib/logo3d';

// The logo faces the reader at the top of the page and turns away as the landing scrolls off.
const FIRST = { yaw: 0, pitch: 0 };
const LAST = { yaw: 0.62, pitch: -0.16 };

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
      drawLogo(ctx, el.width, pose.current);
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
    // On load the logo swings round to face the reader. On scroll it turns while the words move off.
    const swing = gsap.from(pose.current, {
      yaw: -0.5,
      pitch: 0.12,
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
      yPercent: 4, // any lower and the section edge would cut the logo off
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
        {/* The company's own words. Only the name and "Orthopaedics" differ from the text it sent. */}
        <p className="landing-lead">
          Vexella Pharmaceuticals is an Indian Pharmaceuticals Company{' '}
          <em>Started in April 2010</em> and wholesale supply that{' '}
          <em>develops, sources, and distributes</em> therapies in India
        </p>
        <p className="landing-more">
          Vexella Pharmaceuticals Has <em>Standard Quality Products</em> &amp; Has All Range Segments{' '}
          <em>About 50 Products</em> Our Therapeutic areas Are Antibiotics, Cardiology Products,
          Neurology Products, Orthopaedics, diabetes care, Gastro care, pain and bone health,
          antitussive Products, and <span className="whitespace-nowrap">nutrition/wellness.</span>
        </p>
        <p className="landing-links">
          <a className="button" href="#product">
            See our products
          </a>
          <a className="button button-line" href="#contact">
            Contact us
          </a>
        </p>
      </div>
    </section>
  );
}
