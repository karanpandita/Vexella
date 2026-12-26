import { gsap, useMotion } from '../lib/gsap';

const text =
  'We supply prescription medicines and nutrition products from Mumbai and Jammu. This site shows what each one contains, so a doctor, chemist or distributor can check it in a few seconds.';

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
    <section className="statement" ref={ref}>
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
