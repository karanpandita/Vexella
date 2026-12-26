import { gsap, useMotion } from '../lib/gsap';

const text =
  'Vexella Pharmaceuticals supplies antibiotics and gastroenterology, respiratory, neurology and nutrition products. Doctors, chemists and distributors can check what each one contains here.';

export default function Statement() {
  // The words darken one by one as the paragraph moves up the screen.
  const ref = useMotion((section) => {
    gsap.fromTo(
      section.querySelectorAll('.word'),
      { opacity: 0.22 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 72%', end: 'bottom 62%', scrub: 0.4 },
      },
    );
  });

  return (
    <section className="statement" ref={ref} aria-label="What we do">
      <p className="wrap">
        {text.split(' ').map((w, i) => (
          <span className="word" key={i}>
            {w}{' '}
          </span>
        ))}
      </p>
    </section>
  );
}
