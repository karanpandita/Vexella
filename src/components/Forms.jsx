import { useRef, useState } from 'react';
import Pack from './Pack';
import { forms, productList } from '../constants';
import { gsap, ScrollTrigger, useMotion } from '../lib/gsap';

const ground = {
  injection: '#04304b',
  capsule: '#f6a02c',
  tablet: '#bfe8ee',
  liquid: '#b51d27',
  powder: '#1fb6c9',
};
const isDark = (id) => (id === 'injection' || id === 'liquid' ? true : undefined);

export default function Forms({ onShow }) {
  const [active, setActive] = useState(0);
  const trigger = useRef(null);

  // The stage stays in place while the page scrolls past it, one form at a time.
  // Without motion the five panels are simply stacked.
  const ref = useMotion((section) => {
    const q = gsap.utils.selector(section);
    const stage = q('.stage')[0];
    const panels = q('.panel');
    const last = panels.length - 1;
    section.classList.add('is-scene');
    gsap.set(stage, { backgroundColor: ground[forms[0].id] });
    gsap.set(panels.slice(1), { autoAlpha: 0 });

    // One unit of the timeline is one form.
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    panels.forEach((panel, i) => {
      const packs = panel.querySelectorAll('.cluster li');
      const words = panel.querySelector('.panel-text');
      if (i > 0) {
        tl.to(stage, { backgroundColor: ground[forms[i].id], duration: 0.24 }, i - 0.12)
          .set(panel, { autoAlpha: 1 }, i - 0.02)
          .fromTo(words, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.16 }, i)
          .fromTo(
            packs,
            { y: () => window.innerHeight * 0.75, rotation: (n) => (n % 2 ? 9 : -9) },
            { y: 0, rotation: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' },
            i - 0.02,
          );
      }
      if (i < last) {
        tl.to(words, { opacity: 0, y: -50, duration: 0.14, immediateRender: false }, i + 0.84)
          .to(
            packs,
            { y: () => -window.innerHeight, duration: 0.26, stagger: 0.02, ease: 'power2.in' },
            i + 0.72,
          )
          .set(panel, { autoAlpha: 0 }, i + 1.04);
      }
    });
    tl.to({}, { duration: 0.4 }, last + 0.45);

    trigger.current = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      animation: tl,
      invalidateOnRefresh: true,
      onUpdate: (self) =>
        setActive(Math.min(last, Math.floor(self.progress * tl.duration() + 0.02))),
    });

    return () => {
      trigger.current = null;
      section.classList.remove('is-scene');
    };
  }, '(min-height: 540px)');

  const goTo = (i) => {
    const st = trigger.current;
    const at = (i === 0 ? 0 : i + 0.45) / st.animation.duration();
    window.scrollTo({ top: st.start + (st.end - st.start) * at });
  };

  return (
    <section className="forms" aria-labelledby="forms-title" ref={ref}>
      <div className="stage">
        <h2 id="forms-title" className="sr-only">
          Products by form
        </h2>

        <div
          className="forms-nav"
          role="group"
          aria-label="Go to a form"
          data-dark={isDark(forms[active].id)}
        >
          {forms.map((f, i) => (
            <button
              type="button"
              key={f.id}
              aria-label={f.label}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        {forms.map((f) => {
          const items = productList.filter((p) => p.form === f.id);
          return (
            <article
              key={f.id}
              className="panel"
              style={{ '--ground': ground[f.id] }}
              data-dark={isDark(f.id)}
            >
              <div className="wrap panel-grid">
                <div className="panel-text">
                  <h3>{f.label}</h3>
                  <p className="panel-intro">{f.intro}</p>
                  <ul className="panel-list">
                    {items.map((p) => (
                      <li key={p.id}>{p.name}</li>
                    ))}
                  </ul>
                  <button type="button" className="button" onClick={() => onShow(f.id)}>
                    See these {items.length} products
                  </button>
                </div>
                <ul className="cluster" data-count={f.packs.length} aria-hidden="true">
                  {f.packs.map((pack) => (
                    <li key={pack} data-pack={pack}>
                      <Pack pack={pack} sizes="(min-width: 900px) 440px, 50vw" />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
